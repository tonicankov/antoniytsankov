// Content for each in-phone "app" that should open inside the overlay
const apps = {
  contacts: {
    title: "Contacts",
    html: `
      <div class="contacts-page">
        <div class="contacts-inner">
          <header class="contacts-header">
            <img src="icons/profilepic.jfif" alt="Antoniy Tsankov" class="contacts-photo" />
            <h2 class="contacts-name">Antoniy Tsankov</h2>
            <p class="contacts-subtitle"></p>
          </header>

          <section class="contacts-section">
            <h3 class="contacts-section-title">Personal Info</h3>

            <div class="contacts-row">
              <span class="contacts-row-label">Email</span>
              <a href="mailto:tonicankov@gmail.com" class="contacts-row-value">
                tonicankov@gmail.com
              </a>
            </div>

            <div class="contacts-row">
              <span class="contacts-row-label">Location</span>
              <span class="contacts-row-value">Eindhoven</span>
            </div>

            <div class="contacts-row">
              <span class="contacts-row-label">Birthday</span>
              <span class="contacts-row-value">17 May</span>
            </div>
          </section>

          <section class="contacts-section">
            <h3 class="contacts-section-title">Education</h3>

            <div class="contacts-row">
              <span class="contacts-row-label">University</span>
              <span class="contacts-row-value">
                Eindhoven University of Technology
              </span>
            </div>

            <div class="contacts-row">
              <span class="contacts-row-label">Major</span>
              <span class="contacts-row-value">
                Computer Science &amp; Engineering
              </span>
            </div>
          </section>

          <section class="contacts-section">
            <h3 class="contacts-section-title">Links</h3>

            <div class="contacts-row">
              <span class="contacts-row-label">Instagram</span>
              <a href="https://www.instagram.com/tonicankov/" target="_blank"
                 class="contacts-row-value contacts-link-pill">
                <span class="contacts-link-icon">📸</span>
                <span>@tonicankov</span>
              </a>
            </div>

            <div class="contacts-row">
              <span class="contacts-row-label">LinkedIn</span>
              <a href="https://www.linkedin.com/in/antoniy-tsankov-aba4b5240/" target="_blank"
                 class="contacts-row-value contacts-link-pill">
                <span class="contacts-link-icon">💼</span>
                <span>antoniy-tsankov</span>
              </a>
            </div>

            <div class="contacts-row">
              <span class="contacts-row-label">GitHub</span>
              <a href="https://github.com/tonicankov" target="_blank"
                 class="contacts-row-value contacts-link-pill">
                <span class="contacts-link-icon">🐙</span>
                <span>tonicankov</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    `
  },

  // later you can add:
  // gallery: { title: "Gallery", html: `...` },
  gallery: {
    title: "Gallery",
    html: `
      <div class="gallery-page">
        <header class="gallery-header">
          <h2 class="gallery-title">Antoniy's Photo Library</h2>
          <p class="gallery-subtitle">A few snapshots from my life.</p>
        </header>

        <!-- Featured image -->
        <section class="gallery-feature">
          <div class="gallery-feature-image-wrapper">
            <img src="photos/dog.jpg" alt="Featured photo" />
            <div class="gallery-feature-overlay">
              <span class="gallery-feature-label">Image of the Day</span>
              <a href="photos/dog.jpg" target="_blank" class="gallery-feature-button">
                View
              </a>
            </div>
          </div>
        </section>

        <!-- Grid of photos -->
        <section class="gallery-grid">
          <div class="gallery-grid-item">
            <img src="photos/dog.jpg" alt="Photo 1" />
          </div>
           <div class="gallery-grid-item">
            <img src="photos/razhojdam.jpg" alt="Photo 2" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/marathon.png" alt="Photo 5" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/paris.jpg" alt="Photo 8" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/italy2.jpg" alt="Photo 3" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/climb.jpg" alt="Photo 4" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/italy.jpg" alt="Photo 6" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/cool.jpg" alt="Photo 7" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/italy3.jpg" alt="Photo 8" />
          </div>
           <div class="gallery-grid-item">
            <img src="photos/tech.jpg" alt="Photo 7" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/cat.jpg" alt="Photo 3" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/glow.jpg" alt="Photo 4" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/boss.jpg" alt="Photo 6" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/cat2.jpg" alt="Photo 7" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/wow.jpg" alt="Photo 8" />
          </div>
          <div class="gallery-grid-item">
            <img src="photos/ezero.jpg" alt="Photo 7" />
          </div>
          
        </section>
      </div>
    `
  },
  projects: {
  title: "Projects",
  html: `
    <div class="projects-page">
      <header class="projects-header">
        <h2 class="projects-title">Projects</h2>
        <p class="projects-subtitle">
          A collection of things I'm building. More coming soon.
        </p>
      </header>

      <div class="projects-card">
        <div class="projects-under">🚧 Under Construction 🚧</div>
        <p class="projects-under-desc">
          This section will showcase my full projects, will fix once i get my old github back.  
          For now, it’s being built.
        </p>
      </div>
    </div>
  `
},
  
  
  
  notes: {
  title: "Notes",
  html: `
    <div class="notes-page">

      <!-- Recent Note -->
      <div class="note-card note-featured">
        <div class="note-badge">
          <span style="font-size: 0.65rem;">●</span>
          Recent Note
        </div>

        <h3 class="note-title">My principles</h3>
        <p class="note-preview">Reading Ray Dalio's book made me write that up</p>

        <span class="note-date">Oct 22</span>
        <a class="note-open-button" href="#" onclick="openNote(0)">Open</a>
      </div>

      <!-- All Notes -->
      <div class="notes-section-title">All Notes</div>
      <div class="note-card">

        <div class="note-row" onclick="openNote(0)">
          <div>
            <div class="note-row-title">My principles</div>
            <div class="note-row-preview">Reading Ray Dalio's book made me write that up</div>
          </div>
          <div class="note-row-arrow">›</div>
        </div>

        <div class="note-row" onclick="openNote(1)">
          <div>
            <div class="note-row-title">My thoughts on running a marathon with no prep</div>
            <div class="note-row-preview">Not a good idea, but..</div>
          </div>
          <div class="note-row-arrow">›</div>
        </div>

      </div>

    </div>
  `
},music: {
    title: "Music",
    html: `
      <div class="music-page">
        <header class="music-header">
          <div>
            <h2 class="music-title">Antoniy's Music</h2>
            <p class="music-subtitle">Current rotation and recent plays.</p>
          </div>
          <div class="music-profile">
            <img src="icons/profilepic.jfif" alt="Antoniy" />
          </div>
        </header>

        <section class="music-nowplaying-card">
          <div class="music-nowplaying-header">Now Playing</div>
          <div class="music-nowplaying-main">
            <div class="music-album-art">
              <!-- point this to any cover image you like -->
              <img src="music/kendrick.jpg" alt="Now playing cover" />
            </div>
            <div class="music-track-text">
              <div class="music-track-title">Sing About Me, I’m Dying of Thirst</div>
              <div class="music-track-artist">Kendrick Lamar</div>
            </div>
            <button class="music-play-button" type="button">
              <span class="music-play-button-icon">▶</span>
            </button>
          </div>
          <div class="music-progress">
            <div class="music-progress-bar"></div>
          </div>
        </section>

        <section class="music-recent-card">
          <div class="music-recent-header">
            <div class="music-recent-title">Recent Plays</div>
            <div class="music-recent-meta">5 songs</div>
          </div>

          <div class="music-recent-list">
            <div class="music-song-row">
              <div class="music-song-main">
                <div class="music-song-cover">
                  <img src="music/tears.jfif" alt="Song cover" />
                </div>
                <div>
                  <div class="music-song-title">Everybody Wants to Rule the World</div>
                  <div class="music-song-artist">Tears for Fears</div>
                </div>
              </div>
              <div class="music-song-arrow">›</div>
            </div>

            <div class="music-song-row">
              <div class="music-song-main">
                <div class="music-song-cover">
                  <img src="music/50.jfif" alt="Song cover" />
                </div>
                <div>
                  <div class="music-song-title">Life's on The Line</div>
                  <div class="music-song-artist">50 Cent</div>
                </div>
              </div>
              <div class="music-song-arrow">›</div>
            </div>

            <div class="music-song-row">
              <div class="music-song-main">
                <div class="music-song-cover">
                  <img src="music/umb.jfif" alt="Song cover" />
                </div>
                <div>
                  <div class="music-song-title">Umbrella</div>
                  <div class="music-song-artist">Rihanna</div>
                </div>
              </div>
              <div class="music-song-arrow">›</div>
            </div>

            <div class="music-song-row">
              <div class="music-song-main">
                <div class="music-song-cover">
                  <img src="music/medi.jpg" alt="Song cover" />
                </div>
                <div>
                  <div class="music-song-title">Nadezhda</div>
                  <div class="music-song-artist">Medi</div>
                </div>
              </div>
              <div class="music-song-arrow">›</div>
            </div>

            <div class="music-song-row">
              <div class="music-song-main">
                <div class="music-song-cover">
                  <img src="music/journey.jfif" alt="Song cover" />
                </div>
                <div>
                  <div class="music-song-title">Don't Stop Believin'</div>
                  <div class="music-song-artist">Journey</div>
                </div>
              </div>
              <div class="music-song-arrow">›</div>
            </div>
          </div>
        </section>
      </div>
    `
  },

  fitness: {
    title: "Gym",
    html: `
      <div class="fitness-page">
        <header class="fitness-header">
          <h2 class="fitness-title">Training &amp; Gym</h2>
          <p class="fitness-subtitle">
            The sports I train and PRs I care about.
          </p>
        </header>
        <section class="fitness-section">
          <h3 class="fitness-section-title">Key PRs (fill in later)</h3>
          <div class="fitness-card">
            <ul class="fitness-pr-list">
              <li class="fitness-pr-item">
                <span class="fitness-pr-lift">Body weight</span>
                <span class="fitness-pr-value">72 kg</span>
              </li>
              <li class="fitness-pr-item">
                <span class="fitness-pr-lift">Bench press</span>
                <span class="fitness-pr-value">100 kg for 5 reps</span>
              </li>
              
              <li class="fitness-pr-item">
                <span class="fitness-pr-lift">Weighted Pull-ups</span>
                <span class="fitness-pr-value">BW + 60 kg</span>
              </li>
              <li class="fitness-pr-item">
                <span class="fitness-pr-lift">Weighted Dips</span>
                <span class="fitness-pr-value">+50 kg for 10 reps</span>
              </li>
              <li class="fitness-pr-item">
                <span class="fitness-pr-lift">Weighted Muscle-up</span>
                <span class="fitness-pr-value">+10kg</span>
              </li>
              <li class="fitness-pr-item">
                <span class="fitness-pr-lift">Marathon</span>
                <span class="fitness-pr-value">4:20</span>
              </li>
                <li class="fitness-pr-item">
                <span class="fitness-pr-lift">Broad jump</span>
                <span class="fitness-pr-value">292cm</span>
              </li>
               <li class="fitness-pr-item">
                <span class="fitness-pr-lift">400m</span>
                <span class="fitness-pr-value">51</span>
              </li>

            </ul>
            <p class="fitness-pr-note">
             Broad jump and 400m are my U16 PRs from highschool, working back to them rn.
            </p>
          </div>
        </section>

        <section class="fitness-section">
          <h3 class="fitness-section-title">Sports I Train</h3>

          <div class="fitness-card">
            <div class="fitness-sport-name">Bouldering</div>
            <div class="fitness-sport-label"></div>
            <p class="fitness-sport-desc">
              Picked it up recently. I like the problem solving part of it.
            </p>
            <div class="fitness-tags">
              
            </div>
          </div>
        </section>
          <div class="fitness-card">
            <div class="fitness-sport-name">Boxing</div>
            <div class="fitness-sport-label">Figthing · Cardio</div>
            <p class="fitness-sport-desc">
              As beautiful as a combat sport can get. Not sparring often anymore, because I don't want the head trauma. Still doing some heavybag for cardio.
            </p>
            
          </div>

          <div class="fitness-card">
            <div class="fitness-sport-name">Strength Training</div>
            <div class="fitness-sport-label">Gym · Compound lifts</div>
            <p class="fitness-sport-desc">
              My version of therapy.
            </p>
            <div class="fitness-tags">
              <span class="fitness-tag">Bench</span>
              <span class="fitness-tag">Dips</span>
              <span class="fitness-tag">Pull-ups</span>
            </div>
          </div>
          <div class="fitness-card">
            <div class="fitness-sport-name">Football</div>
            <div class="fitness-sport-label">On the weekend</div>
            <p class="fitness-sport-desc">
              I play it recreationally, because of my friends.
            </p>
            <div class="fitness-tags">
              
            </div>
          </div>

          

        
      </div>
    `
  },
   books: {
  title: "Books",
  html: `
    <div class="books-page">
      <header class="books-header">
        <h2 class="books-title">Library</h2>
        <p class="books-subtitle">Some books, movies and series I’ve finished.</p>
      </header>

      <section class="books-section">
        <h3 class="books-section-title">Books</h3>
        <div class="books-card">

          <div class="media-row" onclick="openMediaItem(0)">
            <div class="media-main">
              <div class="media-cover">BK</div>
              <div>
                <div class="media-text-title">Principles</div>
                <div class="media-text-meta">Ray Dalio</div>
                <div class="media-text-rating">★★★★★ · Must read</div>
              </div>
            </div>
            <div class="media-arrow">›</div>
          </div>

          <div class="media-row" onclick="openMediaItem(1)">
            <div class="media-main">
              <div class="media-cover">BK</div>
              <div>
                <div class="media-text-title">Turning pro</div>
                <div class="media-text-meta"> Steven Pressfield </div>
                <div class="media-text-rating">★★★★★ · Expands on the second part of his previous book</div>
              </div>
            </div>
            <div class="media-arrow">›</div>
          </div>

          <div class="media-row" onclick="openMediaItem(2)">
            <div class="media-main">
              <div class="media-cover">BK</div>
              <div>
                <div class="media-text-title">The Almanack of Naval Ravikant</div>
                <div class="media-text-meta"> Eric Jorgenson</div>
                <div class="media-text-rating">★★★★☆ · Simple but worth the read</div>
              </div>
            </div>
            <div class="media-arrow">›</div>
          </div>

          <div class="media-row" onclick="openMediaItem(3)">
            <div class="media-main">
              <div class="media-cover">BK</div>
              <div>
                <div class="media-text-title">The Ancient City</div>
                <div class="media-text-meta">Fustel de Coulanges</div>
                <div class="media-text-rating">★★★★★ · Anthropology</div>
              </div>
            </div>
            <div class="media-arrow">›</div>
          </div>

        </div>
      </section>

      <section class="books-section">
        <h3 class="books-section-title">TV / Series</h3>
        <div class="books-card">

          <div class="media-row" onclick="openMediaItem(1000)">
            <div class="media-main">
              <div class="media-cover">TV</div>
              <div>
                <div class="media-text-title">Sopranos</div>
                <div class="media-text-meta">All seasons</div>
                <div class="media-text-rating"> 10/10 · Best Tv show of all-time</div>
              </div>
            </div>
            <div class="media-arrow">›</div>
          </div>

          <div class="media-row" onclick="openMediaItem(1001)">
            <div class="media-main">
              <div class="media-cover">TV</div>
              <div>
                <div class="media-text-title">The Wire</div>
                <div class="media-text-meta">All seasons</div>
                <div class="media-text-rating"> 10/10 · Everybody able to vote should watch</div>
              </div>
            </div>
            <div class="media-arrow">›</div>
          </div>

          <div class="media-row" onclick="openMediaItem(1002)">
            <div class="media-main">
              <div class="media-cover">TV</div>
              <div>
                <div class="media-text-title">True Detective</div>
                <div class="media-text-meta">Season 1</div>
                <div class="media-text-rating"> 10/10 · Best TV season of all-time</div>
              </div>
            </div>
            <div class="media-arrow">›</div>
          </div>

        </div>
      </section>

      <section class="books-section">
  <h3 class="books-section-title">Movies</h3>
  <div class="books-card">

    <div class="media-row" onclick="openMediaItem(100)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">Enemy</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">9/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(101)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">Nocturnal Animals</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">9/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(102)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">The Grey</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">9/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(103)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">
            The Assassination of Jesse James by the Coward Robert Ford
          </div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">8/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(104)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">Ghost Dog</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">8.5/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(105)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">The Counselor</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">7/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(106)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">Michael Clayton</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">5/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(107)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">Synecdoche, New York</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">9/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

    <div class="media-row" onclick="openMediaItem(108)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">Fresh</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">7.5/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>

   
    <div class="media-row" onclick="openMediaItem(109)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">There Will Be Blood</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">8/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>
    <div class="media-row" onclick="openMediaItem(110)">
      <div class="media-main">
        <div class="media-cover">MV</div>
        <div>
          <div class="media-text-title">Heat</div>
          <div class="media-text-meta">Movie</div>
          <div class="media-text-rating">7.5/10</div>
        </div>
      </div>
      <div class="media-arrow">›</div>
    </div>
  </div>
</section>


      
    </div>
  `
},
    maps: {
    title: "Maps",
    html: `
      <div class="maps-page">
        <header class="maps-header">
          <h2 class="maps-title">Places I’ve Been</h2>
          <p class="maps-subtitle">
            I will implement a map at some point.
          </p>
        </header>

        

          <div class="maps-list">
            <div class="maps-list-title">some of the places I visited so far</div>
            <ul>
              <li>Istanbul</li>
              <li>Barcelona</li>
              <li>Amsterdam</li>
              <li>Rotterdam</li>
              <li>The Hague</li>
              <li>Paris</li>
              <li>Vienna</li>
              <li>Milano</li>
              <li>Torino</li>
              <li>Bologna</li>
              <li>Florence</li>
              <li>Amalfi</li>
              <li>Napoli</li>
              <li>Bucharest</li>
              <li>Brussels</li>
            </ul>
          </div>
          <div class="maps-list">
            <div class="maps-list-title">Trips I planned 2026</div>
            <ul>
              <li>Göteborg</li>
              <li>Frankfurt</li>
              <li>Japan</li>
              <li></li>
              
            </ul>
          </div>
        </section>
      </div>
    `
  }

  // projects: { ... } etc.
};


const overlay = document.getElementById("app-overlay");
const appTitle = document.getElementById("app-title");
const appContent = document.getElementById("app-content");
const appClose = document.getElementById("app-close");
const lockOverlay = document.getElementById("lock-overlay");
const phoneScreen = document.getElementById("phone-screen");

function openApp(key) {
  // If still locked, first unlock
  if (lockOverlay.classList.contains("active")) {
    lockOverlay.classList.remove("active");
  }
  const app = apps[key];
  if (!app) return;
  appTitle.textContent = app.title;
  appContent.innerHTML = app.html;
  overlay.classList.add("open");
}

document.querySelectorAll("[data-app]").forEach(btn => {
  btn.addEventListener("click", () => openApp(btn.dataset.app));
});

appClose.addEventListener("click", () => {
  overlay.classList.remove("open");
});

overlay.addEventListener("click", e => {
  if (e.target === overlay) {
    overlay.classList.remove("open");
  }
});

// Unlock by tapping anywhere on the screen
// Unlock by tapping the lock overlay
lockOverlay.addEventListener("click", () => {
  if (lockOverlay.classList.contains("active")) {
    lockOverlay.classList.remove("active");
  }
});

// Status bar + lock screen time
function updateTime() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, "0");
  const m = now.getMinutes().toString().padStart(2, "0");
  const statusEl = document.getElementById("status-time");
  const lockEl = document.getElementById("lock-time");
  if (statusEl) statusEl.textContent = `${h}:${m}`;
  if (lockEl) lockEl.textContent = `${h}:${m}`;
}
updateTime();
setInterval(updateTime, 60 * 1000);

// Simple note data
const notesData = [
  {
    title: "My principles",
    date: "Oct 22",
    content: `
      <h2> Some of my principles</h2>
      
      <p>Principle 1 Intense realism: prefer truth to comfort.</p>
      <p>See things for what they are, and try to always act in a logical way,
rather than act on feelings, or act on what you want to be true.
Really obvious, sometimes hard for me to actively follow.
Have to remind it to myself every once in a while.
Originally got an in-depth explanation from Robert Greene and 50 Cent's book,
then read about it in Ray Dalio's Principles.</p>
      <p>Principle 2 A good actor will always choose the role they are afraid of.</p>
      <p>I've heard Steven Pressfield say that. You can implement it in your life — when you have options of paths to take, and all seem like a good decision technically, but one scares you. Taking that path
will make you grow the most. Pain + Reflection = Progress. I recently took up public speaking. I am not naturally talented in it. Trying it and improving on it has been much more rewarding
than trying to improve in a field I am talented in. It is true that one has to focus on their strengths, but there are also fields which are required to be at a certain level; otherwise, they become a bottleneck.
Taking up things you are not good at can radically improve neuroplasticity in the brain, which will make you learn better.</p>
      <p>Principle 3 How do you build a good restaurant when the one down the street sucks. </p>
      <p>I heard that phrase from Marc Andreessen. Every time I am faced with a problem (math, life) I try to invert and look at the opposite of it. The example with the restaurant:
your first step will obviously be to go to the restaurant down the street and find out everything you don't like about it. When you start building your own, you will know exactly what not to do.</p>
      <p>Principle 4 Action defines identity</p>
      <p>Again, it is not an alien concept. You can sit there and talk about all your great ideas. If you don't do the work, you won't achieve anything. If you want to be a runner, you go out and run.
You can buy all the equipment, do all the social signaling, but if you don't run consistently — you are not a runner.</p>
      <p>Principle 5 Be open-minded</p>
      <p>I have missed out on many opportunities, and would've missed out on many great friendships, because I used to be the opposite of open-minded. Luckily, I've made big progress on it.</p>
      
    `
  },
  {
    title: "My thoughts on running a marathon with no prep",
    date: "Oct 8",
    content: `
      <h2>Running a marathon without any prep</h2>
      <p>It is not a good idea. A marathon should be an enjoyable experience(maybe slighly painful) where you don't injure yourself. Do I regret it? - No. It reiterated the lesson for me about how important 
      preaparation is. I also finished in around 4 hours which was very tough for me to do since that was my first time running in 5 years. Many people told me I would DNF - shows you sometimes have to be delusional and trust yourself. </p>
    `
  }
];

const mediaData = [
  {
    id: 0,
    type: "Book",
    title: "Principles",
    year: "2017",
    rating: "★★★★★",
    description: `
      <p>One of the most important books I've read. I believe everyone, no matter the field or stage in their life can learn something from it. Ray seems really down to earth, for a person with 11 figure net worth. </p>
      
    `
  },
  {
    id: 1,
    type: "Book",
    title: "Turning Pro",
    year: "2013",
    rating: "★★★★★",
    description: `
      <p>In his previous book The War of Art he has a chapter on turning pro. He extends on it really well in this one. 
      The pro, :

shows up every single day,

does the work no matter how he feels,

treats his craft like a duty, not a mood,

works through fear,

acts with intention,

doesn’t wait for inspiration,

doesn’t care about validation,

doesn’t negotiate with excuses,

becomes who he says he wants to be through action,

uses resistance as a compass</p>
    `
  },
  {
    id: 2,
    type: "Book",
    title: "Almanack of Naval Ravikant",
    year: "2020",
    rating: "★★★★☆",
    description: `
      <p>The main idea I got from that book is: if you are not creating leverage by writing code or creating media, you will become uncompetitive.</p>
    `
  },
   {
    id: 3,
    type: "Book",
    title: "The Ancient city",
    year: "1864",
    rating: "★★★★★",
    description: `
      <p>At first I thought this will be a history book. I believe its antrophology + political science. It can help you think better about modelling human behaviour, understanding power and group dynamics.</p>
    `
  },
  {
    id: 1000,
    type: "TV",
    title: "Sopranos",
    year: "1999",
    rating: "★★★★★",
    description: `
      <p>Best TV show ever made.</p>
    `
  },
  {
    id: 1001,
    type: "TV",
    title: "The Wire",
    year: "2002",
    rating: "★★★★★",
    description: `
      <p>When you start watching the show you think it is about cops and drug dealers. Then you watch into later seasons and you realize its about how the institutions of a country can fail 
      its citizens and how the environment can shape outcomes. There was a politician who said everyone who wants to be in politics should watch it. I think everyone who is able to vote should watch it. </p>
    `
  },
  {
    id: 1002,
    type: "TV",
    title: "True Detective",
    year: "2014",
    rating: "★★★★★",
    description: `
      <p>Season 1 is the only worth watching; the seasons are not connected. The show is very cinematic and well crafted, but it stands out with its philosophical aspect. It makes you think about meaning. </p>
    `
  }
];

// Opens a note
function openNote(index) {
  const note = notesData[index];
  if (!note) return;

  const appContent = document.getElementById("app-content");
  const appTitle = document.getElementById("app-title");
  if (!appContent || !appTitle) return;

  // Change the header title to the note title (optional)
  appTitle.textContent = "Notes";

  appContent.innerHTML = `
    <div class="notes-page">
      <a href="javascript:void(0)" class="note-detail-back" onclick="goBackFromNote()">
        <span class="note-detail-back-icon">‹</span>
        <span>Back</span>
      </a>

      <h2 class="note-detail-title">${note.title}</h2>
      <p class="note-date">${note.date}</p>

      <div style="margin-top: 0.75rem; line-height: 1.5;">
        ${note.content}
      </div>
    </div>
  `;
}

function openMediaItem(id) {
  const item = mediaData.find(x => x.id === id);
  if (!item) return;

  const appContent = document.getElementById("app-content");
  const appTitle = document.getElementById("app-title");

  appTitle.textContent = item.type;

  appContent.innerHTML = `
    <div class="notes-page">

      <a href="javascript:void(0)" class="note-detail-back" onclick="goBackFromMedia()">
        <span class="note-detail-back-icon">‹</span>
        <span>Back</span>
      </a>

      <h2 class="note-detail-title">${item.title}</h2>
      <p class="note-date">${item.type} · ${item.year}</p>

      <p style="color:#f97316; margin-top:0.5rem;">
        ${item.rating}
      </p>

      <div style="margin-top:1rem; line-height:1.55;">
        ${item.description}
      </div>

    </div>
  `;
}

function goBackFromNote() {
  const app = apps.notes;
  const appContent = document.getElementById("app-content");
  const appTitle = document.getElementById("app-title");
  if (!app || !appContent || !appTitle) return;

  appTitle.textContent = app.title;
  appContent.innerHTML = app.html;
}

function goBackFromMedia() {
  const appContent = document.getElementById("app-content");
  const appTitle = document.getElementById("app-title");

  appTitle.textContent = apps.books.title;
  appContent.innerHTML = apps.books.html;
}