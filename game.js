const $ = s => document.querySelector(s);

const title = $('#title-screen'),
    dialogue = $('#dialogue'),
    words = $('#words'),
    nameLabel = $('#name'),
    choices = $('#choices'),
    hud = $('#hud'),
    sceneCanvas = $('#scene'),
    blood = $('#blood'),
    black = $('#black'),
    ending = $('#end');

const chapters = {
    1: 'Chapter I · The walk home',
    2: 'Chapter II · The invitation',
    3: 'Chapter III · Her house'
};

const locations = {
    street: 'The walk home',
    porch: 'Dani’s front porch',
    bedroom: 'Your bedroom',
    nightstreet: 'The walk back',
    nightporch: 'Dani’s doorstep',
    living: 'Dani’s living room'
};

let scene = 'street',
    chapter = 1,
    typingTimer = 0,
    typing = false,
    line = '',
    current = null,
    busy = false,
    session = 0,
    sceneTimer = 0,
    deathFrame = 0;

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateHUD() {
    $('#chapter').textContent = chapters[chapter];
    $('#location').textContent = locations[scene];
}

function setScene(value) {
    if (scene === value) return;

    scene = value;
    clearTimeout(sceneTimer);

    sceneCanvas.style.opacity = '0.25';

    sceneTimer = setTimeout(() => {
        Art.change(value);
        sceneCanvas.style.opacity = '1';
    }, reduced ? 0 : 280);
}

function finishTyping() {
    clearInterval(typingTimer);
    typingTimer = 0;
    typing = false;
    words.textContent = line;

    for (const button of choices.children) {
        button.disabled = false;
    }
}

// DIALOGUE SYSTEM

function show(id) {
    if (id === 'death') {
        die();
        return;
    }

    const n = story[id];

    if (!n) return;

    current = n;
    busy = false;

    clearInterval(typingTimer);

    if (n.scene) setScene(n.scene);
    if (n.chapter) chapter = n.chapter;

    updateHUD();

    nameLabel.textContent = n.who;

    nameLabel.style.color =
        n.who === 'Narrator' ? '#b4c1d4' :
        n.who === 'You' ? '#d2d6df' :
        '#d4aab3';

    line = n.line;
    words.textContent = '';
    choices.replaceChildren();

    dialogue.classList.remove('enter');
    void dialogue.offsetWidth;
    dialogue.classList.add('enter');

    const opts = n.choices || [['Continue', n.next]];

    for (const [label, target] of opts) {
        const el = document.createElement('button');

        el.textContent = label;
        el.type = 'button';
        el.disabled = true;

        if (!n.choices) {
            el.className = 'continue';
        }

        el.addEventListener('click', () => {
            if (busy) return;

            if (typing) {
                finishTyping();
                return;
            }

            busy = true;
            show(target);
        });

        choices.append(el);
    }

    if (reduced) {
        finishTyping();
        return;
    }

    let i = 0;
    typing = true;

    typingTimer = setInterval(() => {
        i += 2;
        words.textContent = line.slice(0, i);

        if (i >= line.length) {
            finishTyping();
        }

    }, 18);
}

// Click dialogue to skip the typing animation

words.addEventListener('click', () => {
    if (typing) finishTyping();
});

// Keyboard controls

window.addEventListener('keydown', e => {
    if (
        dialogue.hidden ||
        ending.hidden === false ||
        ['BUTTON', 'INPUT'].includes(document.activeElement.tagName)
    ) return;

    if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();

        if (typing) {
            finishTyping();
        } else if (current?.next) {
            show(current.next);
        }

    } else if (['1', '2', '3'].includes(e.key) && !typing) {
        const button = choices.children[Number(e.key) - 1];

        if (button) button.click();
    }
});

// START OR RESTART THE GAME

function begin() {
    session++;

    cancelAnimationFrame(deathFrame);
    clearTimeout(sceneTimer);
    clearInterval(typingTimer);

    title.hidden = true;
    ending.hidden = true;
    dialogue.hidden = false;
    hud.hidden = false;

    blood.style.display = 'none';
    black.style.opacity = '0';
    sceneCanvas.style.opacity = '1';

    Art.change('street');

    scene = 'street';
    chapter = 1;

    updateHUD();
    show('start');
}

$('#begin').addEventListener('click', begin);
$('#again').addEventListener('click', begin);

// BLOOD SPLATTER AND DRIPPING ANIMATION

function bloodAnimation(run) {
    blood.style.display = 'block';

    const ratio = Math.min(devicePixelRatio || 1, 2);
    const w = blood.clientWidth;
    const h = blood.clientHeight;

    blood.width = w * ratio;
    blood.height = h * ratio;

    const c = blood.getContext('2d');

    c.scale(ratio, ratio);

    const splats = Array.from({ length: 48 }, (_, i) => {
        const a = Math.random() * Math.PI * 2;
        const spread = Math.random() ** .55;

        return {
            x: w * .5 + Math.cos(a) * spread * w * .63,
            y: h * .27 + Math.sin(a) * spread * h * .47,
            r: 6 + Math.random() ** 1.6 * 55,
            dx: Math.cos(a) * 55,
            dy: Math.sin(a) * 40,
            delay: Math.random() * .3,
            drip: 80 + Math.random() * h * .73,
            wide: Math.random() * 11 + 2,
            angle: a
        };
    });

    const start = performance.now();

    function paint(now) {
        if (run !== session) return;

        const t = (now - start) / 1000;

        c.clearRect(0, 0, w, h);

        c.fillStyle = 'rgba(45,0,9,' + Math.min(.46, t * .2) + ')';
        c.fillRect(0, 0, w, h);

        for (const p of splats) {
            const a = Math.max(0, Math.min(1, (t - p.delay) * 6));

            if (!a) continue;

            let x = p.x + p.dx * a;
            let y = p.y + p.dy * a;

            const r = p.r * a;

            const d = Math.min(
                h * 1.2,
                Math.max(0, t - .28) ** 1.45 * p.drip * .22
            );

            const shade = c.createLinearGradient(
                x,
                y - r,
                x,
                y + r + d
            );

            shade.addColorStop(0, '#781724');
            shade.addColorStop(.5, '#9d1c31');
            shade.addColorStop(1, '#500916');

            c.fillStyle = shade;

            c.beginPath();
            c.ellipse(x, y, r, r * .69, p.angle, 0, Math.PI * 2);
            c.fill();

            if (d > 0) {
                c.beginPath();

                c.moveTo(x - r * .36, y);

                c.quadraticCurveTo(
                    x - p.wide * .42,
                    y + d * .22,
                    x - p.wide * .35,
                    y + d
                );

                c.quadraticCurveTo(
                    x,
                    y + d + Math.min(15, p.wide * 1.5),
                    x + p.wide * .35,
                    y + d
                );

                c.quadraticCurveTo(
                    x + p.wide * .6,
                    y + d * .22,
                    x + r * .36,
                    y
                );

                c.fill();
            }
        }

        if (t < 4.1) {
            deathFrame = requestAnimationFrame(paint);
        }
    }

    deathFrame = requestAnimationFrame(paint);
}

// DEATH AND ENDING

function die() {
    if (busy && dialogue.hidden) return;

    busy = true;
    typing = false;

    clearInterval(typingTimer);

    dialogue.hidden = true;
    hud.hidden = true;

    const run = session;

    if (!reduced) {
        bloodAnimation(run);
    } else {
        blood.style.display = 'none';
    }

    // Fade to black

    setTimeout(() => {
        if (run === session) {
            black.style.opacity = '1';
        }
    }, reduced ? 0 : 2800);

    // Only display Play again

    setTimeout(() => {
        if (run !== session) return;

        blood.style.display = 'none';
        ending.hidden = false;

        $('#again').focus();

    }, reduced ? 50 : 4400);
}

// AMBIENT WINTER SOUND

let audio = null,
    master = null,
    noise = null,
    soundOn = false;

$('#sound').addEventListener('click', async () => {
    try {
        if (!audio) {
            audio = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

            master = audio.createGain();
            master.gain.value = 0;
            master.connect(audio.destination);

            const buffer = audio.createBuffer(
                1,
                audio.sampleRate * 4,
                audio.sampleRate
            );

            const data = buffer.getChannelData(0);

            let last = 0;

            for (let i = 0; i < data.length; i++) {
                last = (
                    last + Math.random() * .12 - .06
                ) / 1.05;

                data[i] = last;
            }

            noise = audio.createBufferSource();

            noise.buffer = buffer;
            noise.loop = true;

            const filter = audio.createBiquadFilter();

            filter.type = 'lowpass';
            filter.frequency.value = 400;

            noise.connect(filter);
            filter.connect(master);

            noise.start();
        }

        await audio.resume();

        soundOn = !soundOn;

        master.gain.setTargetAtTime(
            soundOn ? .35 : 0,
            audio.currentTime,
            .2
        );

        $('#sound').textContent =
            soundOn ? 'Sound on' : 'Sound off';

        $('#sound').setAttribute(
            'aria-pressed',
            String(soundOn)
        );

    } catch {
        $('#sound').textContent = 'Sound unavailable';
    }
});
