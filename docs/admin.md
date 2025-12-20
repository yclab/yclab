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

<div style="margin-top: 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">

<!-- Current User Info -->
<div style="padding: 2rem; background: #fff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
<h3 style="margin-top: 0; color: #333;">Your Current Connection</h3>
<div id="user-ip-info" style="margin-top: 1rem; font-size: 0.9rem; color: #555;">
Loading connection details...
</div>
<script>
fetch('https://ipapi.co/json/')
.then(response => response.json())
.then(data => {
const infoHtml = `
<ul style="list-style: none; padding: 0; margin: 0;">
<li style="padding: 8px 0; border-bottom: 1px solid #eee;">
<strong>IP Address:</strong> ${data.ip}
</li>
<li style="padding: 8px 0; border-bottom: 1px solid #eee;">
<strong>Location:</strong> ${data.city}, ${data.region}, ${data.country_name}
</li>
<li style="padding: 8px 0; border-bottom: 1px solid #eee;">
<strong>ISP:</strong> ${data.org}
</li>
<li style="padding: 8px 0;">
<strong>Coordinates:</strong> ${data.latitude}, ${data.longitude}
</li>
</ul>
`;
document.getElementById('user-ip-info').innerHTML = infoHtml;
})
.catch(error => {
document.getElementById('user-ip-info').innerHTML = 'Could not fetch IP info (blocker enabled?)';
});
</script>
</div>

<!-- Global Distribution Map (ClustrMaps) -->
<div style="padding: 2rem; background: #fff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
<h3 style="margin-top: 0; color: #333;">Global Visitor Map</h3>
<div style="margin-top: 1rem; text-align: center;">
<!-- 
INSTRUCTIONS TO ACTIVATE MAP:
1. Go to https://clustrmaps.com/
2. Enter your site URL: yech.science
3. Register (free).
4. Select the "Map Widget" (Globe or Flat map).
5. Copy the provided script code.
6. Replace the placeholder below with your script.
-->
<div style="padding: 2rem; background: #f8f9fa; border: 2px dashed #ddd; border-radius: 8px; color: #888;">
<p style="margin-bottom: 1rem;">Map Widget Placeholder</p>
<a href="https://clustrmaps.com/" target="_blank" style="font-size: 0.8rem; background: #333; color: #fff; padding: 6px 12px; text-decoration: none; border-radius: 4px;">Get ClustrMaps Code</a>
</div>
</div>
</div>

</div>