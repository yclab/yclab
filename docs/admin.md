<style>
.admin-page .admin-card {
  margin-top: 1.5rem;
  padding: 2rem;
  background: linear-gradient(145deg, rgba(28,40,60,.64), rgba(18,28,44,.42));
  border: 1px solid var(--lab-border, rgba(255,255,255,.1));
  border-radius: 1.25rem;
  box-shadow: 0 18px 48px rgba(0,0,0,.2);
}
.admin-page h2 {
  margin: 0 0 .5rem;
  font-family: var(--lab-font-display, 'Fraunces', 'Manrope', Georgia, serif);
  color: #f8fbff;
  font-weight: 750;
  letter-spacing: -.02em;
}
.admin-page h3 {
  margin: 0 0 .5rem;
  color: #f8fbff;
  font-weight: 650;
}
.admin-page .stat-grid {
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;
}
.admin-page .stat-box {
  padding: 1rem 1.5rem;
  background: rgba(255,255,255,.04);
  border-radius: .95rem;
  min-width: 150px;
  text-align: center;
}
.admin-page .stat-label {
  font-size: .82rem;
  color: rgba(230,237,247,.6);
  margin-bottom: .35rem;
}
.admin-page .stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #f8fbff;
}
.admin-page .info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.admin-page .info-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0 0;
}
.admin-page .info-list li {
  padding: .5rem 0;
  border-bottom: 1px solid rgba(255,255,255,.06);
  color: rgba(230,237,247,.72);
  font-size: .88rem;
}
.admin-page .info-list li strong {
  color: var(--lab-gold, #d7b56d);
  font-weight: 600;
}
.admin-page .map-wrap {
  margin-top: 1rem;
  text-align: center;
  display: flex;
  justify-content: center;
}
@media (max-width: 720px) {
  .admin-page .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
<div class="admin-page">
  <h1>Admin Dashboard</h1>

  <div class="admin-card">
    <h2>Visitor Statistics</h2>
    <div id="visitor-statistics" style="margin-top: 1rem;">
      <div class="stat-grid">
        <div class="stat-box">
          <div class="stat-label">Total Page Views</div>
          <span id="busuanzi_container_site_pv"><span id="busuanzi_value_site_pv" class="stat-value">…</span></span>
        </div>
        <div class="stat-box">
          <div class="stat-label">Unique Visitors</div>
          <span id="busuanzi_container_site_uv"><span id="busuanzi_value_site_uv" class="stat-value">…</span></span>
        </div>
      </div>
      <div id="localhost-warning" style="display:none; margin-top: 1rem; color: #f06b88; font-size: .82rem; background: rgba(162,0,52,.2); padding: .5rem 1rem; border-radius: .65rem;">
        <strong>Note:</strong> You are viewing this on localhost. Deploy to <strong>yech.science</strong> for accurate stats.
      </div>
      <script>
        (function() {
          var pvEl = document.getElementById('busuanzi_value_site_pv');
          var uvEl = document.getElementById('busuanzi_value_site_uv');
          var script = document.createElement('script');
          script.async = true;
          script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
          script.onerror = function() {
            if (pvEl && pvEl.textContent === '…') pvEl.textContent = '—';
            if (uvEl && uvEl.textContent === '…') uvEl.textContent = '—';
          };
          document.head.appendChild(script);
          if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            document.getElementById('localhost-warning').style.display = 'block';
          }
        })();
      </script>
    </div>
  </div>

  <div class="info-grid">
    <div class="admin-card">
      <h3>Your Current Connection</h3>
      <div id="user-ip-info" style="margin-top: 1rem; font-size: .88rem; color: rgba(230,237,247,.72);">
        Loading connection details…
      </div>
      <script>
        (function() {
          var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          var timer = ctrl ? setTimeout(function() { ctrl.abort(); }, 5000) : null;
          fetch('https://ipinfo.io/json', ctrl ? { signal: ctrl.signal } : {})
            .then(function(r) { return r.json(); })
            .then(function(d) {
              if (timer) clearTimeout(timer);
              var loc = (d.loc || '').split(',');
              document.getElementById('user-ip-info').innerHTML =
                '<ul class="info-list">' +
                '<li><strong>IP Address:</strong> ' + (d.ip || '—') + '</li>' +
                '<li><strong>Location:</strong> ' + (d.city || '') + ', ' + (d.region || '') + ', ' + (d.country || '') + '</li>' +
                '<li><strong>ISP:</strong> ' + (d.org || '—') + '</li>' +
                '<li><strong>Coordinates:</strong> ' + (loc[0] || '') + ', ' + (loc[1] || '') + '</li>' +
                '</ul>';
            })
            .catch(function() {
              document.getElementById('user-ip-info').textContent = 'Could not fetch connection info.';
            });
        })();
      </script>
    </div>
    <div class="admin-card">
      <h3>Global Visitor Map</h3>
      <div class="map-wrap" id="clstr-map-wrap">
        <script type="text/javascript" id="clstr_globe" src="https://clustrmaps.com/globe.js?d=dP22PMYANRZlWVfwm3qfSXQ2tTipAmg_LqwCETW3ypQ" onerror="window.__clstrFailed=true"></script>
        <p id="clstr-fallback" style="display:none; margin: .75rem 0 0; font-size: .84rem; color: rgba(203,213,225,.72);">
          Global visitor map unavailable (blocked by network/ad-blocker or failed to load).
        </p>
        <script>
          (function() {
            var wrap = document.getElementById('clstr-map-wrap');
            var fallback = document.getElementById('clstr-fallback');
            function checkMap() {
              if (!wrap || !fallback) return;
              var hasWidget = wrap.querySelector('canvas, iframe, img, a[href*="clustrmaps"]');
              if (window.__clstrFailed || !hasWidget) {
                fallback.style.display = 'block';
              }
            }
            if (window.__clstrFailed) checkMap();
            else setTimeout(checkMap, 3000);
          })();
        </script>
      </div>
    </div>
  </div>
</div>