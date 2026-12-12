(function(){
  var EN={
    nav_features:"Features",nav_install:"How to install",nav_support:"Support",
    eyebrow:"Music app for Android",
    tagline:"Your music, your lyrics, your universe, in one app.",
    lead:"Play songs with lyrics that move with the music, make your own lyric Posters & Videos, listen together with friends, and keep it all offline. Free.",
    download:"Download APK",howto:"How to install",
    req:"Requires Android 8.0 or newer · Official download from GitHub",
    features_title:"Everything you need to enjoy music",
    f_lyrics_t:"Synced lyrics",f_lyrics_d:"Lyrics are fetched from many providers at once and move with the song, with quick-lyric animations, translation and romanization.",
    f_proj_t:"Create Project",f_proj_d:"Make lyric Posters and Videos in a CapCut-style editor: preview, timeline, undo/redo, templates and a Template Gallery.",
    f_together_t:"Listen Together & Chat",f_together_d:"Follow friends, listen to the same song at the same time, and chat WhatsApp-style right inside the app.",
    f_offline_t:"Offline",f_offline_d:"Download songs, use Smart Downloads, and keep playing when the internet drops with offline mode.",
    f_yt_t:"Ad-free YouTube mode",f_yt_d:"For Google accounts: Home, Shorts, search, history, Watch later, live chat, comments and video downloads up to 2K.",
    f_ai_t:"✦ Gemini AI",f_ai_d:"Voice or text commands like “Hai, open Faded by Alan”, ask AI about a video, and set volume, EQ, tempo and pitch.",
    f_di_t:"Dynamic Island",f_di_d:"A floating island with several presets, a lyrics card, a draggable progress bar and a ✦ AI button. No Accessibility permission needed.",
    f_streak_t:"Streaks & Achievements",f_streak_d:"Keep a daily streak and grow your flame from the first spark all the way to the Golden Crown. Rare achievements like White Holes await the most loyal.",
    f_recap_t:"Yearly Recap",f_recap_d:"From 1 November to 31 December, see your top songs, artists and minutes listened this year, then share them.",
    f_theme_t:"Themes & looks",f_theme_d:"Live themes, gallery backgrounds, colour palettes, a spinning vinyl and a landscape player.",
    f_widget_t:"Widgets",f_widget_d:"Home-screen player widgets showing the cover, title and artist of what's playing.",
    f_id_t:"Identify a song",f_id_d:"Recognise songs playing around you, hum via Google/YouTube search, or type a line of lyrics.",
    install_title:"How to install",
    s1_t:"Download the APK",s1_d:"Tap “Download APK” above. The file comes from NovarioN's official releases page on GitHub.",
    s2_t:"Allow unknown sources",s2_d:"When you open the file, Android asks to allow “Install unknown apps” for your browser or file manager. Turn it on once.",
    s3_t:"If Play Protect warns you",s3_d:"NovarioN isn't installed from the Play Store, so Play Protect may show a warning. Choose “More details”, then “Install anyway”.",
    s4_t:"Open & sign in",s4_d:"Sign in with Google for all features and data that comes back when you switch phones, or continue as a guest.",
    update_note:"Future updates can be checked right inside the app.",
    support_title:"Support NovarioN",
    support_d:"NovarioN is built and maintained independently, free and without ads. If you enjoy it, any support means a lot.",
    lic_title:"License & credits",
    lic_d:'NovarioN is built on <a href="https://github.com/MetrolistGroup/Metrolist" rel="noopener">Metrolist</a> and released under the <a href="https://www.gnu.org/licenses/gpl-3.0.html" rel="noopener">GPL-3.0</a> license. Releases and source code (coming soon): <a href="https://github.com/NatanaelSimarmata/NovarioN" rel="noopener">github.com/NatanaelSimarmata/NovarioN</a>.',
    data_d:"Music and lyrics data from YouTube Music, Deezer and LRCLIB. NovarioN is not affiliated with YouTube, Google, Deezer or Spotify.",
    nf_t:"This page drifted into the void.",nf_b:"Back to home"
  };
  var ID={}, btn=document.getElementById('langBtn');
  document.querySelectorAll('[data-i18n]').forEach(function(e){ID[e.dataset.i18n]=e.textContent});
  document.querySelectorAll('[data-i18n-html]').forEach(function(e){ID[e.dataset.i18nHtml]=e.innerHTML});
  function apply(l){
    var d=l==='en'?EN:ID;
    document.querySelectorAll('[data-i18n]').forEach(function(e){if(d[e.dataset.i18n])e.textContent=d[e.dataset.i18n]});
    document.querySelectorAll('[data-i18n-html]').forEach(function(e){if(d[e.dataset.i18nHtml])e.innerHTML=d[e.dataset.i18nHtml]});
    document.documentElement.lang=l; if(btn)btn.textContent=l==='en'?'ID':'EN';
  }
  var q=new URLSearchParams(location.search).get('lang');
  var cur=q==='en'?'en':'id'; if(cur==='en')apply('en');
  if(btn)btn.addEventListener('click',function(){cur=cur==='en'?'id':'en';apply(cur);
    var u=new URL(location.href); if(cur==='en')u.searchParams.set('lang','en'); else u.searchParams.delete('lang'); history.replaceState(null,'',u)});
})();
