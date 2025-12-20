# Admin Dashboard

<div style="margin-top: 2rem; padding: 2rem; background: #fff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); text-align: center;">
  <h2>Visitor Statistics</h2>
  
  <div id="visitor-statistics" style="margin-top: 20px; font-size: 1rem; color: #666;">
      <!-- Busuanzi Visitor Statistics -->
      <script>
        // We always load the script on the admin page to check if it works
        var script = document.createElement('script');
        script.async = true;
        script.src = '//busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
        document.head.appendChild(script);
      </script>
      
      <div id="busuanzi-stats" style="display: flex; flex-direction: column; align-items: center; gap: 1rem;">
          <div style="display: flex; gap: 2rem; justify-content: center;">
            <div style="padding: 1rem; background: #f8f9fa; border-radius: 8px; min-width: 150px;">
                <div style="font-size: 0.9rem; color: #888; margin-bottom: 0.5rem;">Total Page Views</div>
                <span id="busuanzi_container_site_pv">
                    <span id="busuanzi_value_site_pv" style="font-size: 1.5rem; font-weight: 700; color: #333;">...</span>
                </span>
            </div>
            
            <div style="padding: 1rem; background: #f8f9fa; border-radius: 8px; min-width: 150px;">
                <div style="font-size: 0.9rem; color: #888; margin-bottom: 0.5rem;">Unique Visitors</div>
                <span id="busuanzi_container_site_uv">
                    <span id="busuanzi_value_site_uv" style="font-size: 1.5rem; font-weight: 700; color: #333;">...</span>
                </span>
            </div>
          </div>
          
          <!-- Localhost Warning -->
          <div id="localhost-warning" style="display:none; margin-top: 1rem; color: #d32f2f; font-size: 0.9rem; background: #ffebee; padding: 0.5rem 1rem; border-radius: 4px;">
              <strong>Note:</strong> You are viewing this on localhost. These numbers are shared with other localhost users.
              Deploy to your domain (yech.science) to see accurate statistics.
          </div>
      </div>
      
      <script>
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            document.getElementById('localhost-warning').style.display = 'block';
        }
      </script>
  </div>
</div>
