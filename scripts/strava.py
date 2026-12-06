"""Fetch my latest public Strava run and write the few numbers the site shows.

Run by .github/workflows/strava.yml. Needs STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET,
plus either refresh_token.txt (the saved token) or STRAVA_CODE (a one-time code from the
authorize page, used once during setup). Writes out/strava.json and the newest refresh
token back to refresh_token.txt, because Strava can replace it on every refresh.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

TOKEN_URL = "https://www.strava.com/oauth/token"
API = "https://www.strava.com/api/v3"
RUN_TYPES = {"Run", "TrailRun", "VirtualRun"}


def post(url, fields):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(fields).encode(), method="POST")
    with urllib.request.urlopen(req, timeout=30) as res:
        return json.load(res)


def get(path, token):
    req = urllib.request.Request(API + path, headers={"Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req, timeout=30) as res:
        return json.load(res)


def decode_polyline(text):
    points, i, lat, lng = [], 0, 0, 0
    while i < len(text):
        for axis in (0, 1):
            shift = result = 0
            while True:
                b = ord(text[i]) - 63
                i += 1
                result |= (b & 0x1F) << shift
                shift += 5
                if b < 0x20:
                    break
            delta = ~(result >> 1) if result & 1 else result >> 1
            if axis == 0:
                lat += delta
            else:
                lng += delta
        points.append((lat / 1e5, lng / 1e5))
    return points


def route_shape(polyline, keep=60):
    """Only the outline of the route, scaled to 0..1, with no coordinates.
    The first and last 15% are dropped so the start and finish (often home) are not shown."""
    pts = decode_polyline(polyline or "")
    if len(pts) < 10:
        return None
    cut = int(len(pts) * 0.15)
    pts = pts[cut:len(pts) - cut]
    step = max(1, len(pts) // keep)
    pts = pts[::step]
    xs, ys = [p[1] for p in pts], [-p[0] for p in pts]
    span = max(max(xs) - min(xs), max(ys) - min(ys)) or 1
    ox = (1 - (max(xs) - min(xs)) / span) / 2
    oy = (1 - (max(ys) - min(ys)) / span) / 2
    return [[round(ox + (x - min(xs)) / span, 3), round(oy + (y - min(ys)) / span, 3)] for x, y in zip(xs, ys)]


def main():
    cid, secret = os.environ["STRAVA_CLIENT_ID"], os.environ["STRAVA_CLIENT_SECRET"]
    code = os.environ.get("STRAVA_CODE", "").strip()
    saved = open("refresh_token.txt").read().strip() if os.path.exists("refresh_token.txt") else ""
    if code:
        tok = post(TOKEN_URL, {"client_id": cid, "client_secret": secret, "code": code, "grant_type": "authorization_code"})
    elif saved:
        tok = post(TOKEN_URL, {"client_id": cid, "client_secret": secret, "refresh_token": saved, "grant_type": "refresh_token"})
    else:
        sys.exit("No Strava token yet: run the workflow once with the code from the authorize page (see README).")
    for secret_value in (tok["access_token"], tok["refresh_token"]):
        print(f"::add-mask::{secret_value}")
    with open("refresh_token.txt", "w") as f:
        f.write(tok["refresh_token"])

    acts = get("/athlete/activities?per_page=30", tok["access_token"])
    runs = [a for a in acts if (a.get("sport_type") or a.get("type")) in RUN_TYPES
            and not a.get("private") and a.get("visibility", "everyone") != "only_me"]
    os.makedirs("out", exist_ok=True)
    if not runs:
        print("No public run in the last 30 activities; keeping the old file.")
        if os.path.exists("previous.json"):
            os.replace("previous.json", "out/strava.json")
        else:
            with open("out/strava.json", "w") as f:
                f.write("{}")
        return
    r = runs[0]
    data = {
        "name": r.get("name"),
        "type": {"TrailRun": "Trail run", "VirtualRun": "Treadmill"}.get(r.get("sport_type") or r.get("type"), "Run"),
        "start_date_local": r.get("start_date_local"),
        "distance_m": r.get("distance"),
        "moving_time_s": r.get("moving_time"),
        "elevation_m": r.get("total_elevation_gain"),
        "avg_hr": r.get("average_heartrate"),
        "url": f"https://www.strava.com/activities/{r['id']}",
        "shape": route_shape((r.get("map") or {}).get("summary_polyline")),
    }
    with open("out/strava.json", "w") as f:
        json.dump(data, f, separators=(",", ":"))
    print(f"Last run: {data['name']}, {data['distance_m'] / 1000:.2f} km")


if __name__ == "__main__":
    main()
