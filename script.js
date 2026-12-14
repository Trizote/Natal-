'use strict';

// Placeholder de arquitetura: nunca expor chaves reais no cliente
// const NORTH_POLE_API_KEY = 'YOUR_API_KEY_HERE';

(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const systemStatus = document.getElementById('system-status');
        const devtoolsGuardBanner = document.getElementById('devtools-guard-banner');
        const devtoolsGuardText = document.getElementById('devtools-guard-text');

        const loginSection = document.getElementById('login-section');
        const scheduleStatus = document.getElementById('schedule-status');
        const countdownReadout = document.getElementById('countdown-readout');
        const loginForm = document.getElementById('credential-login-form');
        const usernameInput = document.getElementById('login-username');
        const passwordInput = document.getElementById('login-password');
        const loginButton = document.getElementById('btn-login');
        const loginFeedback = document.getElementById('login-feedback');

        const sleighDropSection = document.getElementById('sleigh-drop-section');
        const sleighUserBadge = document.getElementById('sleigh-user-badge');
        const sleighStatusText = document.getElementById('sleigh-status-text');
        const sleighRig = document.getElementById('sleigh-rig');
        const droppedGiftParcel = document.getElementById('dropped-gift-parcel');
        const parcelLandingShadow = document.getElementById('parcel-landing-shadow');
        const parcelLandingRing = document.getElementById('parcel-landing-ring');

        const giftSection = document.getElementById('gift-section');
        const activeUserBadge = document.getElementById('active-user-badge');
        const logoutButton = document.getElementById('btn-logout');
        const giftGreeting = document.getElementById('gift-greeting');

        const closedGiftStage = document.getElementById('closed-gift-stage');
        const openBoxButton = document.getElementById('btn-open-box');
        const giftCtaLabel = document.getElementById('gift-cta-label');

        const minigameStage = document.getElementById('minigame-stage');
        const minigameScoreEl = document.getElementById('minigame-score');
        const minigameLivesEl = document.getElementById('minigame-lives');
        const minigameArena = document.getElementById('minigame-arena');
        const minigameEntities = document.getElementById('minigame-entities');
        const minigameBasket = document.getElementById('minigame-basket');
        const minigameOverlay = document.getElementById('minigame-overlay');
        const minigameOverlayTitle = document.getElementById('minigame-overlay-title');
        const minigameOverlayDesc = document.getElementById('minigame-overlay-desc');
        const startMinigameButton = document.getElementById('btn-start-minigame');
        const moveLeftButton = document.getElementById('btn-move-left');
        const moveRightButton = document.getElementById('btn-move-right');

        const openedGiftStage = document.getElementById('opened-gift-stage');
        const prizeBadge = document.getElementById('prize-badge');
        const prizeIcon = document.getElementById('prize-icon');
        const prizeTitle = document.getElementById('prize-title');
        const prizeDescription = document.getElementById('prize-description');
        const claimStatusNote = document.getElementById('claim-status-note');
        const claimPrizeButton = document.getElementById('btn-claim-prize');

        const trollOutcome = document.getElementById('troll-outcome');
        const trollHeadline = document.getElementById('troll-headline');
        const trollMessage = document.getElementById('troll-message');
        const followUpPunchline = document.getElementById('follow-up-punchline');
        const pixTrapZone = document.getElementById('pix-trap-zone');
        const runawayPixButton = document.getElementById('btn-runaway-pix');
        const replayMinigameButton = document.getElementById('btn-replay-minigame');

        const toggleSimChristmasButton = document.getElementById('btn-toggle-sim-christmas');
        const clearLogButton = document.getElementById('btn-clear-log');
        const testLogEntries = document.getElementById('test-log-entries');

        const CHRISTMAS_2026_START_MS = Date.parse('2026-12-25T00:00:00-03:00');
        const CHRISTMAS_2026_END_MS = Date.parse('2026-12-25T23:59:59.999-03:00');
        const SIMULATED_CHRISTMAS_MS = Date.parse('2026-12-25T00:05:00-03:00');
        const DEVTOOLS_THRESHOLD_PX = 165;
        const GOAL_GIFTS = 5;
        const MAX_COALS = 3;

        const PIX_FAKE_VALUES = Object.freeze([
            'R$ 500,00 💸',
            'R$ 0,01 🪙',
            'Vale 1 Semente 🌻',
            'R$ -12,50 😅',
            'Cupom 0% OFF 🎟️'
        ]);

        const GIFT_PROFILES = new Map([
            [
                'lucy',
                Object.freeze({
                    password: 'lucy2026',
                    displayName: 'Lucy',
                    sleighMessage: 'Papai Noel passou com o trenó e soltou o presente da Lucy!',
                    greeting:
                        'FELIZ NATAL, LUCY! O Papai Noel deixou sua caixa em 3D. Toque na caixa para abrir, vença o mini-game do Polo Norte e tente resgatar seu presente!',
                    loadingSteps: [
                        'Validando credencial da Lucy no Polo Norte...',
                        'Aquecendo os motores do trenó para a rota da Lucy...',
                        'Papai Noel levantando voo!'
                    ],
                    prize: Object.freeze({
                        badge: 'Edição Especial da Lucy',
                        icon: '🐹📖',
                        title: 'Livro de Hamster — Manual Completo do Bochechudo',
                        description:
                            'Edição ilustrada de colecionador com segredos sobre hamsters fofinhos, bochechas cheias de sementes e corridas na rodinha de madrugada.',
                        claimLabel: 'Resgatar Livro de Hamster 🐹'
                    }),
                    troll: Object.freeze({
                        headline: 'TROLAGEM DE NATAL ATIVADA, LUCY! 😂',
                        message:
                            'Feliz Natal, Lucy! Na hora de resgatar, os hamsters invadiram a biblioteca do Polo Norte, roeram todas as páginas do seu livro e só deixaram um cupom de 0% de desconto em girassol.',
                        punchline: 'Acho que eu iria fazer isso...'
                    }),
                    pixTaunts: Object.freeze([
                        'Lucy, o PIX fugiu do trenó! 😂',
                        'Feliz Natal, Lucy! Dinheiro não dá em árvore! 🎄',
                        'O Papai Noel olhou seu extrato e deu risada! 🎅',
                        'Calma, Lucy, o PIX já foi pra outra rena!',
                        'Desiste, Lucy, só vale o nosso Feliz Natal!'
                    ])
                })
            ],
            [
                'giovanne',
                Object.freeze({
                    password: 'giov2026',
                    displayName: 'Giovanne',
                    sleighMessage: 'Papai Noel passou com o trenó e soltou o drop do Giovanne!',
                    greeting:
                        'FELIZ NATAL, GIOVANNE! O Papai Noel deixou sua caixa 3D no trenó express. Toque na caixa para abrir, vença o mini-game e tente resgatar seu drop!',
                    loadingSteps: [
                        'Validando credencial do Giovanne no Polo Norte...',
                        'Aquecendo os motores do trenó para a rota do Giovanne...',
                        'Papai Noel levantando voo!'
                    ],
                    prize: Object.freeze({
                        badge: 'Drop de Natal do Giovanne',
                        icon: '🎯🔫',
                        title: 'Skin Exclusiva do VALORANT — Linha Trenó Radiante',
                        description:
                            'Visual natalino lendário com efeitos brilhantes, rastros de neve e finalizador temático de fim de ano.',
                        claimLabel: 'Resgatar Skin do VALORANT 🎯'
                    }),
                    troll: Object.freeze({
                        headline: 'TROLAGEM DE NATAL ATIVADA, GIOVANNE! 🤣',
                        message:
                            'Feliz Natal, Giovanne! Quando você clicou em resgatar, o duende do servidor trocou a skin por uma facada nas costas no round decisivo e 3 derrotas seguidas no ranked.',
                        punchline: 'Acho que eu iria fazer isso...'
                    }),
                    pixTaunts: Object.freeze([
                        'Giovanne, esse PIX não é pra você! 😂',
                        'Feliz Natal, Giovanne! Vai na fé que é miragem! 🎄',
                        'O Papai Noel mandou avisar: saldo zero, Giovanne! 🎅',
                        'Tá achando que é loteria, Giovanne? Não alcança!',
                        'Corre não, Giovanne, o botão já pegou o trenó!'
                    ])
                })
            ]
        ]);

        const sessionState = {
            profile: null,
            timers: new Set(),
            dodgeAttempts: 0,
            lastDodgeTs: 0,
            inspectorOpen: false,
            simulateChristmas: false,
            claimingBusy: false,
            game: {
                running: false,
                rafId: null,
                spawnTimerId: null,
                lastFrameMs: 0,
                basketXRatio: 0.5,
                keys: { left: false, right: false },
                touchDir: 0,
                giftsCaught: 0,
                coalsHit: 0,
                items: []
            }
        };

        const appendTestLog = (message) => {
            const now = new Date();
            const hh = String(now.getHours()).padStart(2, '0');
            const mm = String(now.getMinutes()).padStart(2, '0');
            const ss = String(now.getSeconds()).padStart(2, '0');

            const row = document.createElement('div');
            row.className = 'log-row';

            const timeSpan = document.createElement('span');
            timeSpan.className = 'log-time';
            timeSpan.textContent = `[${hh}:${mm}:${ss}]`;

            const textSpan = document.createElement('span');
            textSpan.className = 'log-text';
            textSpan.textContent = message;

            row.appendChild(timeSpan);
            row.appendChild(textSpan);
            testLogEntries.appendChild(row);
            testLogEntries.scrollTop = testLogEntries.scrollHeight;
        };

        const registerTimer = (callback, delayMs) => {
            const id = setTimeout(() => {
                sessionState.timers.delete(id);
                callback();
            }, delayMs);
            sessionState.timers.add(id);
            return id;
        };

        const clearAllTimers = () => {
            sessionState.timers.forEach((id) => clearTimeout(id));
            sessionState.timers.clear();
        };

        const getEffectiveNowMs = () => {
            return sessionState.simulateChristmas ? SIMULATED_CHRISTMAS_MS : Date.now();
        };

        const formatCountdown = (remainingMs) => {
            const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            return `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
        };

        const isDevToolsProbablyOpen = () => {
            const widthGap = Math.abs(window.outerWidth - window.innerWidth);
            const heightGap = Math.abs(window.outerHeight - window.innerHeight);
            return widthGap > DEVTOOLS_THRESHOLD_PX || heightGap > DEVTOOLS_THRESHOLD_PX;
        };

        const syncInspectorGuardUi = () => {
            const detected = isDevToolsProbablyOpen();
            if (detected !== sessionState.inspectorOpen) {
                appendTestLog(
                    detected
                        ? 'Radar F12 ativado: janela de inspeção detectada.'
                        : 'Radar F12 normalizado.'
                );
            }
            sessionState.inspectorOpen = detected;

            if (detected) {
                devtoolsGuardText.textContent =
                    'Tentativa de espiar no F12 detectada! Feche o painel de desenvolvedor para liberar as ações da caixa de Natal.';
                devtoolsGuardBanner.classList.remove('hidden');
            } else {
                devtoolsGuardBanner.classList.add('hidden');
            }

            return detected;
        };

        const getChristmasWindowStatus = (nowMs = getEffectiveNowMs()) => {
            if (nowMs < CHRISTMAS_2026_START_MS) {
                return {
                    active: false,
                    beforeStart: true,
                    remainingMs: CHRISTMAS_2026_START_MS - nowMs,
                    reason: 'As credenciais só ficam ativas em 25/12/2026 a partir da meia-noite (00:00).'
                };
            }

            if (nowMs > CHRISTMAS_2026_END_MS) {
                return {
                    active: false,
                    beforeStart: false,
                    remainingMs: 0,
                    reason: 'A janela de ativação do dia 25/12/2026 já foi encerrada.'
                };
            }

            return {
                active: true,
                beforeStart: false,
                remainingMs: 0,
                reason: sessionState.simulateChristmas
                    ? 'Simulação ativa: 25/12/2026 às 00:05 (acesso liberado para teste).'
                    : 'Credenciais ativas: hoje é 25/12/2026!'
            };
        };

        const refreshScheduleUi = () => {
            const status = getChristmasWindowStatus();
            scheduleStatus.textContent = status.reason;
            scheduleStatus.className = `schedule-status ${status.active ? 'schedule-open' : 'schedule-locked'}`;

            if (!status.active && status.beforeStart && !sessionState.simulateChristmas) {
                countdownReadout.textContent = `Contagem até 25/12/2026 00:00: ${formatCountdown(status.remainingMs)}`;
                countdownReadout.classList.remove('hidden');
            } else {
                countdownReadout.classList.add('hidden');
            }

            toggleSimChristmasButton.textContent = sessionState.simulateChristmas
                ? 'Simular 25/12 00:00: ON'
                : 'Simular 25/12 00:00: OFF';
            toggleSimChristmasButton.classList.toggle('is-active-sim', sessionState.simulateChristmas);

            if (!sessionState.profile) {
                if (sessionState.simulateChristmas) {
                    systemStatus.textContent = 'Simulação 25/12 Ativa';
                } else {
                    systemStatus.textContent = status.active ? 'Natal Ativo' : 'Bloqueado até 25/12 00:00';
                }
            }

            return status.active;
        };

        const sanitizeLogin = (rawValue) => {
            if (typeof rawValue !== 'string') {
                return '';
            }
            return rawValue.trim().toLowerCase();
        };

        const showFeedback = (element, message, type) => {
            element.textContent = message;
            element.className = 'feedback-banner';

            const classMap = new Map([
                ['loading', 'feedback-loading'],
                ['error', 'feedback-error']
            ]);

            element.classList.add(classMap.get(type) || 'feedback-loading');
        };

        const resetRunawayPixButton = () => {
            sessionState.dodgeAttempts = 0;
            sessionState.lastDodgeTs = 0;
            runawayPixButton.style.position = 'relative';
            runawayPixButton.style.left = '0px';
            runawayPixButton.style.top = '0px';
            runawayPixButton.textContent = `Resgatar PIX de ${PIX_FAKE_VALUES[0]}`;
        };

        const stopMinigameLoop = () => {
            sessionState.game.running = false;
            if (sessionState.game.rafId !== null) {
                cancelAnimationFrame(sessionState.game.rafId);
                sessionState.game.rafId = null;
            }
            if (sessionState.game.spawnTimerId !== null) {
                clearInterval(sessionState.game.spawnTimerId);
                sessionState.game.spawnTimerId = null;
            }
            sessionState.game.keys.left = false;
            sessionState.game.keys.right = false;
            sessionState.game.touchDir = 0;
        };

        const clearArenaItems = () => {
            sessionState.game.items.forEach((item) => {
                if (item.el && item.el.parentNode) {
                    item.el.parentNode.removeChild(item.el);
                }
            });
            sessionState.game.items = [];
            minigameEntities.replaceChildren();
        };

        const updateBasketVisual = () => {
            const arenaWidth = minigameArena.clientWidth || 320;
            const basketWidth = minigameBasket.offsetWidth || 84;
            const minCenter = basketWidth / 2 + 8;
            const maxCenter = Math.max(minCenter, arenaWidth - basketWidth / 2 - 8);
            const px = minCenter + sessionState.game.basketXRatio * (maxCenter - minCenter);
            minigameBasket.style.left = `${px}px`;
            minigameBasket.style.transform = 'translateX(-50%)';
        };

        const syncMinigameHud = () => {
            minigameScoreEl.textContent = `🎁 ${sessionState.game.giftsCaught} / ${GOAL_GIFTS}`;
            minigameLivesEl.textContent = `💣 ${sessionState.game.coalsHit} / ${MAX_COALS}`;
        };

        const prepareMinigameStage = (overlayTitle, overlayDesc, buttonLabel) => {
            stopMinigameLoop();
            clearArenaItems();
            sessionState.game.giftsCaught = 0;
            sessionState.game.coalsHit = 0;
            sessionState.game.basketXRatio = 0.5;
            syncMinigameHud();
            updateBasketVisual();

            minigameOverlayTitle.textContent = overlayTitle;
            minigameOverlayDesc.textContent = overlayDesc;
            startMinigameButton.textContent = buttonLabel;
            minigameOverlay.classList.remove('hidden');
        };

        const unlockPrizeAfterMinigame = () => {
            stopMinigameLoop();
            clearArenaItems();
            const profile = sessionState.profile;
            if (!profile) {
                return;
            }

            const { prize } = profile;
            prizeBadge.textContent = prize.badge;
            prizeIcon.textContent = prize.icon;
            prizeTitle.textContent = prize.title;
            prizeDescription.textContent = prize.description;
            claimPrizeButton.textContent = prize.claimLabel;
            claimPrizeButton.disabled = false;
            claimStatusNote.classList.add('hidden');
            trollOutcome.classList.add('hidden');
            resetRunawayPixButton();

            minigameStage.classList.add('hidden');
            openedGiftStage.classList.remove('hidden');
            appendTestLog(`Mini-game concluído por ${profile.displayName} — presente liberado para resgate.`);
        };

        const handleMinigameLoss = () => {
            stopMinigameLoop();
            clearArenaItems();
            appendTestLog('Mini-game perdeu: 3 carvões atingiram o cesto.');
            prepareMinigameStage(
                'Opa! 3 Carvões Caíram no Cesto 💣',
                'Os duendes bagunceiros acertaram o cesto! Tente novamente para liberar o resgate do presente.',
                'Tentar Novamente 🔄'
            );
        };

        const spawnFallingEntity = () => {
            if (!sessionState.game.running) {
                return;
            }

            const arenaWidth = minigameArena.clientWidth || 320;
            const isGift = Math.random() < 0.64;
            const margin = 28;
            const x = margin + Math.random() * Math.max(20, arenaWidth - margin * 2);
            const speed = (isGift ? 105 : 122) + Math.random() * 42;

            const el = document.createElement('div');
            el.className = `falling-item ${isGift ? 'falling-gift' : 'falling-coal'}`;
            el.textContent = isGift ? '🎁' : '💣';
            el.style.left = `${x}px`;
            el.style.transform = 'translate(-50%, -40px)';
            minigameEntities.appendChild(el);

            sessionState.game.items.push({
                el,
                x,
                y: -40,
                speed,
                isGift
            });
        };

        const stepMinigameFrame = (nowMs) => {
            if (!sessionState.game.running) {
                return;
            }

            const dt = Math.min(0.05, (nowMs - sessionState.game.lastFrameMs) / 1000 || 0.016);
            sessionState.game.lastFrameMs = nowMs;

            let dir = sessionState.game.touchDir;
            if (sessionState.game.keys.left) {
                dir -= 1;
            }
            if (sessionState.game.keys.right) {
                dir += 1;
            }

            if (dir !== 0) {
                sessionState.game.basketXRatio = Math.max(
                    0,
                    Math.min(1, sessionState.game.basketXRatio + dir * 0.95 * dt)
                );
                updateBasketVisual();
            }

            const arenaHeight = minigameArena.clientHeight || 250;
            const basketWidth = minigameBasket.offsetWidth || 84;
            const basketCenterX = parseFloat(minigameBasket.style.left) || minigameArena.clientWidth / 2;
            const catchTopY = arenaHeight - 54;
            const catchBottomY = arenaHeight - 10;

            const remaining = [];
            for (const item of sessionState.game.items) {
                item.y += item.speed * dt;
                item.el.style.transform = `translate(-50%, ${item.y}px)`;

                const withinX = Math.abs(item.x - basketCenterX) <= basketWidth * 0.54;
                const withinY = item.y + 18 >= catchTopY && item.y - 10 <= catchBottomY;

                if (withinX && withinY) {
                    if (item.el.parentNode) {
                        item.el.parentNode.removeChild(item.el);
                    }
                    if (item.isGift) {
                        sessionState.game.giftsCaught += 1;
                        syncMinigameHud();
                        if (sessionState.game.giftsCaught >= GOAL_GIFTS) {
                            unlockPrizeAfterMinigame();
                            return;
                        }
                    } else {
                        sessionState.game.coalsHit += 1;
                        syncMinigameHud();
                        if (sessionState.game.coalsHit >= MAX_COALS) {
                            handleMinigameLoss();
                            return;
                        }
                    }
                    continue;
                }

                if (item.y > arenaHeight + 24) {
                    if (item.el.parentNode) {
                        item.el.parentNode.removeChild(item.el);
                    }
                    continue;
                }

                remaining.push(item);
            }

            sessionState.game.items = remaining;
            sessionState.game.rafId = requestAnimationFrame(stepMinigameFrame);
        };

        const startMinigame = () => {
            if (!sessionState.profile) {
                return;
            }
            if (syncInspectorGuardUi()) {
                showFeedback(loginFeedback, 'Feche o F12 para jogar o mini-game.', 'error');
                return;
            }

            stopMinigameLoop();
            clearArenaItems();
            sessionState.game.giftsCaught = 0;
            sessionState.game.coalsHit = 0;
            sessionState.game.basketXRatio = 0.5;
            sessionState.game.running = true;
            sessionState.game.lastFrameMs = performance.now();
            syncMinigameHud();
            updateBasketVisual();

            minigameOverlay.classList.add('hidden');
            appendTestLog(`Mini-game iniciado por ${sessionState.profile.displayName}.`);

            spawnFallingEntity();
            sessionState.game.spawnTimerId = setInterval(spawnFallingEntity, 780);
            sessionState.game.rafId = requestAnimationFrame(stepMinigameFrame);
        };

        const runUnwrapSequence = (steps) => {
            return new Promise((resolve) => {
                let index = 0;
                showFeedback(loginFeedback, steps[index], 'loading');

                const intervalId = setInterval(() => {
                    index += 1;
                    if (index < steps.length) {
                        showFeedback(loginFeedback, steps[index], 'loading');
                    } else {
                        clearInterval(intervalId);
                        resolve();
                    }
                }, 950);
            });
        };

        const resetSleighVisuals = () => {
            sleighRig.classList.remove('is-flying');
            droppedGiftParcel.classList.remove('is-dropping');
            parcelLandingShadow.classList.remove('is-visible');
            parcelLandingRing.classList.remove('is-visible');
        };

        const resetGiftStages = (profile) => {
            stopMinigameLoop();
            clearArenaItems();
            sessionState.claimingBusy = false;

            openBoxButton.classList.remove('is-opening');
            openBoxButton.disabled = false;
            giftCtaLabel.textContent = 'Toque na Caixa para Desembrulhar';

            closedGiftStage.classList.remove('hidden');
            minigameStage.classList.add('hidden');
            openedGiftStage.classList.add('hidden');
            trollOutcome.classList.add('hidden');
            claimStatusNote.classList.add('hidden');

            claimPrizeButton.disabled = false;
            claimPrizeButton.textContent = profile.prize.claimLabel;
            trollHeadline.textContent = '';
            trollMessage.textContent = '';
            followUpPunchline.textContent = profile.troll.punchline;
            resetRunawayPixButton();
        };

        const playSleighDropAndEnterGift = (profile) => {
            clearAllTimers();
            sessionState.profile = profile;

            systemStatus.textContent = `Logado: ${profile.displayName}`;
            sleighUserBadge.textContent = `Rota de: ${profile.displayName}`;
            activeUserBadge.textContent = `Pacote de: ${profile.displayName}`;
            giftGreeting.textContent = profile.greeting;
            sleighStatusText.textContent = 'O trenó do Papai Noel está cruzando o céu bem devagar...';

            resetGiftStages(profile);
            resetSleighVisuals();

            loginSection.classList.add('hidden');
            giftSection.classList.add('hidden');
            sleighDropSection.classList.remove('hidden');

            appendTestLog(`Trenó do Papai Noel iniciado para ${profile.displayName}.`);

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    sleighRig.classList.add('is-flying');
                });
            });

            registerTimer(() => {
                sleighStatusText.textContent = profile.sleighMessage;
                droppedGiftParcel.classList.add('is-dropping');
                parcelLandingShadow.classList.add('is-visible');
                parcelLandingRing.classList.add('is-visible');
                appendTestLog(`Presente solto na rota de ${profile.displayName}.`);
            }, 2450);

            registerTimer(() => {
                sleighStatusText.textContent = 'Pacote pousou com brilho! Preparando sua caixa 3D...';
            }, 4350);

            registerTimer(() => {
                sleighDropSection.classList.add('hidden');
                resetSleighVisuals();
                giftSection.classList.remove('hidden');
                appendTestLog(`Caixa 3D liberada para ${profile.displayName}.`);
            }, 5250);
        };

        const handleLoginSubmit = async (event) => {
            event.preventDefault();

            try {
                if (syncInspectorGuardUi()) {
                    appendTestLog('Login bloqueado: F12 aberto.');
                    throw new Error('Feche o F12 antes de tentar fazer login.');
                }

                const windowStatus = getChristmasWindowStatus();
                refreshScheduleUi();

                if (!windowStatus.active) {
                    appendTestLog('Login bloqueado: antes de 25/12/2026 00:00.');
                    throw new Error(windowStatus.reason);
                }

                const username = sanitizeLogin(usernameInput.value);
                const password = typeof passwordInput.value === 'string' ? passwordInput.value : '';

                if (!username || !password) {
                    throw new Error('Preencha o usuário e a senha para entrar.');
                }

                if (!GIFT_PROFILES.has(username)) {
                    appendTestLog(`Login falhou: usuário "${username}" não encontrado.`);
                    throw new Error('Credencial não encontrada. Use o login de Lucy ou Giovanne.');
                }

                const profile = GIFT_PROFILES.get(username);
                if (password !== profile.password) {
                    appendTestLog(`Login falhou: senha incorreta para "${username}".`);
                    throw new Error('Senha incorreta para esta credencial.');
                }

                appendTestLog(`Credencial validada para ${profile.displayName}.`);
                loginButton.disabled = true;
                await runUnwrapSequence(profile.loadingSteps);

                loginFeedback.textContent = '';
                loginFeedback.className = 'feedback-banner hidden';

                playSleighDropAndEnterGift(profile);
            } catch (error) {
                const message = error instanceof Error ? error.message : 'Falha ao validar credencial.';
                showFeedback(loginFeedback, message, 'error');
            } finally {
                loginButton.disabled = false;
            }
        };

        const handleOpenGiftBox = () => {
            try {
                if (!sessionState.profile) {
                    throw new Error('Sessão inválida. Faça login novamente.');
                }

                if (!getChristmasWindowStatus().active) {
                    throw new Error('A janela de 25/12/2026 já encerrou.');
                }

                if (syncInspectorGuardUi()) {
                    throw new Error('Feche o F12 para abrir a caixa de presente.');
                }

                openBoxButton.disabled = true;
                openBoxButton.classList.add('is-opening');
                giftCtaLabel.textContent = 'Desamarrando o laço dourado...';
                appendTestLog(`Caixa 3D aberta por ${sessionState.profile.displayName}.`);

                registerTimer(() => {
                    closedGiftStage.classList.add('hidden');
                    minigameStage.classList.remove('hidden');
                    prepareMinigameStage(
                        `Desafio de Natal de ${sessionState.profile.displayName} 🎄`,
                        'Pegue 5 presentes antes de encostar em 3 carvões para liberar o resgate!',
                        'Iniciar Mini-Game 🎁'
                    );
                }, 1150);
            } catch (error) {
                const message = error instanceof Error ? error.message : 'Erro ao abrir a caixa.';
                showFeedback(loginFeedback, message, 'error');
            }
        };

        const handleClaimTroll = () => {
            try {
                if (!sessionState.profile) {
                    throw new Error('Sessão expirada. Entre novamente.');
                }

                if (syncInspectorGuardUi()) {
                    throw new Error('Feche o F12 para resgatar.');
                }

                if (sessionState.claimingBusy || claimPrizeButton.disabled) {
                    return;
                }

                sessionState.claimingBusy = true;
                claimPrizeButton.disabled = true;
                claimPrizeButton.classList.add('is-checking');
                claimStatusNote.textContent = 'Consultando estoque dos duendes no Polo Norte...';
                claimStatusNote.classList.remove('hidden');

                registerTimer(() => {
                    claimPrizeButton.classList.remove('is-checking');
                    claimStatusNote.classList.add('hidden');

                    const { troll } = sessionState.profile;
                    trollHeadline.textContent = troll.headline;
                    trollMessage.textContent = troll.message;
                    followUpPunchline.textContent = troll.punchline;
                    resetRunawayPixButton();
                    trollOutcome.classList.remove('hidden');

                    claimPrizeButton.textContent = 'Resgate Trolado 🎁';
                    sessionState.claimingBusy = false;
                    appendTestLog(`Trolagem de resgate disparada para ${sessionState.profile.displayName}.`);
                }, 420);
            } catch (error) {
                sessionState.claimingBusy = false;
                claimPrizeButton.disabled = false;
                const message = error instanceof Error ? error.message : 'Erro ao processar resgate.';
                showFeedback(loginFeedback, message, 'error');
            }
        };

        const evadePixButton = (event) => {
            if (event && event.cancelable) {
                event.preventDefault();
            }

            if (!sessionState.profile) {
                return;
            }

            const now = performance.now();
            if (now - sessionState.lastDodgeTs < 140) {
                return;
            }
            sessionState.lastDodgeTs = now;
            sessionState.dodgeAttempts += 1;

            const zoneRect = pixTrapZone.getBoundingClientRect();
            const btnRect = runawayPixButton.getBoundingClientRect();

            const maxLeft = Math.max(0, zoneRect.width - btnRect.width - 16);
            const maxTop = Math.max(0, zoneRect.height - btnRect.height - 16);

            const nextLeft = Math.floor(Math.random() * maxLeft);
            const nextTop = Math.floor(Math.random() * maxTop);

            runawayPixButton.style.position = 'absolute';
            runawayPixButton.style.left = `${nextLeft}px`;
            runawayPixButton.style.top = `${nextTop}px`;

            const taunts = sessionState.profile.pixTaunts;
            const taunt = taunts[(sessionState.dodgeAttempts - 1) % taunts.length];
            const fakeVal = PIX_FAKE_VALUES[sessionState.dodgeAttempts % PIX_FAKE_VALUES.length];
            runawayPixButton.textContent = `${fakeVal} — ${taunt}`;
            appendTestLog(`Botão PIX fugiu (${sessionState.dodgeAttempts}ª tentativa).`);
        };

        const handleReplayMinigame = () => {
            if (!sessionState.profile) {
                return;
            }
            openedGiftStage.classList.add('hidden');
            trollOutcome.classList.add('hidden');
            minigameStage.classList.remove('hidden');
            prepareMinigameStage(
                `Revanche de Natal de ${sessionState.profile.displayName} 🎄`,
                'Pegue 5 presentes novamente sem encostar em 3 carvões!',
                'Jogar Agora 🎁'
            );
            appendTestLog(`Revanche do mini-game aberta para ${sessionState.profile.displayName}.`);
        };

        const handleLogout = () => {
            clearAllTimers();
            stopMinigameLoop();
            clearArenaItems();

            const previousName = sessionState.profile ? sessionState.profile.displayName : 'usuário';
            sessionState.profile = null;
            sessionState.dodgeAttempts = 0;
            usernameInput.value = '';
            passwordInput.value = '';

            resetSleighVisuals();
            sleighDropSection.classList.add('hidden');
            giftSection.classList.add('hidden');
            loginSection.classList.remove('hidden');
            loginFeedback.textContent = '';
            loginFeedback.className = 'feedback-banner hidden';
            refreshScheduleUi();
            appendTestLog(`Sessão encerrada (${previousName}).`);
        };

        const handleToggleSimulation = () => {
            sessionState.simulateChristmas = !sessionState.simulateChristmas;
            refreshScheduleUi();
            appendTestLog(
                sessionState.simulateChristmas
                    ? 'Simulação de 25/12/2026 00:05 ATIVADA — login liberado para teste.'
                    : 'Simulação de 25/12/2026 DESATIVADA — voltando ao relógio real.'
            );
        };

        const handleClearLog = () => {
            testLogEntries.replaceChildren();
            appendTestLog('Log limpo.');
        };

        const updateBasketFromClientX = (clientX) => {
            if (!sessionState.game.running) {
                return;
            }
            const rect = minigameArena.getBoundingClientRect();
            if (rect.width <= 0) {
                return;
            }
            const ratio = (clientX - rect.left) / rect.width;
            sessionState.game.basketXRatio = Math.max(0, Math.min(1, ratio));
            updateBasketVisual();
        };

        refreshScheduleUi();
        syncInspectorGuardUi();
        appendTestLog('Sistema de teste iniciado.');
        setInterval(refreshScheduleUi, 1000);

        window.addEventListener('resize', () => {
            syncInspectorGuardUi();
            updateBasketVisual();
        });

        window.addEventListener('keydown', (event) => {
            if (!sessionState.game.running) {
                return;
            }
            if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
                sessionState.game.keys.left = true;
            } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
                sessionState.game.keys.right = true;
            }
        });

        window.addEventListener('keyup', (event) => {
            if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
                sessionState.game.keys.left = false;
            } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
                sessionState.game.keys.right = false;
            }
        });

        minigameArena.addEventListener('pointerdown', (event) => {
            if (!sessionState.game.running) {
                return;
            }
            updateBasketFromClientX(event.clientX);
        });

        minigameArena.addEventListener('pointermove', (event) => {
            if (!sessionState.game.running) {
                return;
            }
            if (event.pointerType === 'touch' || event.buttons > 0) {
                updateBasketFromClientX(event.clientX);
            }
        });

        moveLeftButton.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            sessionState.game.touchDir = -1;
        });
        moveRightButton.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            sessionState.game.touchDir = 1;
        });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach((evName) => {
            moveLeftButton.addEventListener(evName, () => {
                if (sessionState.game.touchDir === -1) {
                    sessionState.game.touchDir = 0;
                }
            });
            moveRightButton.addEventListener(evName, () => {
                if (sessionState.game.touchDir === 1) {
                    sessionState.game.touchDir = 0;
                }
            });
        });

        startMinigameButton.addEventListener('click', startMinigame);
        replayMinigameButton.addEventListener('click', handleReplayMinigame);
        toggleSimChristmasButton.addEventListener('click', handleToggleSimulation);
        clearLogButton.addEventListener('click', handleClearLog);
        loginForm.addEventListener('submit', handleLoginSubmit);
        openBoxButton.addEventListener('click', handleOpenGiftBox);
        claimPrizeButton.addEventListener('click', handleClaimTroll);
        logoutButton.addEventListener('click', handleLogout);

        runawayPixButton.addEventListener('pointerdown', evadePixButton);
        runawayPixButton.addEventListener('mouseover', evadePixButton);
        runawayPixButton.addEventListener('touchstart', evadePixButton, { passive: false });
        runawayPixButton.addEventListener('click', evadePixButton);
    });
})();
