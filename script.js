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
        const loginForm = document.getElementById('credential-login-form');
        const usernameInput = document.getElementById('login-username');
        const passwordInput = document.getElementById('login-password');
        const loginButton = document.getElementById('btn-login');
        const loginFeedback = document.getElementById('login-feedback');

        const giftSection = document.getElementById('gift-section');
        const activeUserBadge = document.getElementById('active-user-badge');
        const logoutButton = document.getElementById('btn-logout');
        const giftGreeting = document.getElementById('gift-greeting');

        const closedGiftStage = document.getElementById('closed-gift-stage');
        const openBoxButton = document.getElementById('btn-open-box');
        const giftCtaLabel = document.getElementById('gift-cta-label');

        const openedGiftStage = document.getElementById('opened-gift-stage');
        const prizeBadge = document.getElementById('prize-badge');
        const prizeIcon = document.getElementById('prize-icon');
        const prizeTitle = document.getElementById('prize-title');
        const prizeDescription = document.getElementById('prize-description');
        const claimPrizeButton = document.getElementById('btn-claim-prize');

        const trollOutcome = document.getElementById('troll-outcome');
        const trollHeadline = document.getElementById('troll-headline');
        const trollMessage = document.getElementById('troll-message');
        const followUpPunchline = document.getElementById('follow-up-punchline');
        const pixTrapZone = document.getElementById('pix-trap-zone');
        const runawayPixButton = document.getElementById('btn-runaway-pix');

        const CHRISTMAS_2026_START_MS = Date.parse('2026-12-25T00:00:00-03:00');
        const CHRISTMAS_2026_END_MS = Date.parse('2026-12-25T23:59:59.999-03:00');
        const DEVTOOLS_THRESHOLD_PX = 165;

        const GIFT_PROFILES = new Map([
            [
                'lucy',
                Object.freeze({
                    password: 'lucy2026',
                    displayName: 'Lucy',
                    greeting:
                        'FELIZ NATAL, LUCY! O Papai Noel embrulhou uma caixa especial em 3D só para você. Toque no pacote para abrir e tente resgatar seu presente!',
                    loadingSteps: [
                        'Validando credencial da Lucy no Polo Norte...',
                        'Preparando o laço dourado da caixa 3D da Lucy...',
                        'Pacote pronto para entrega!'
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
                    greeting:
                        'FELIZ NATAL, GIOVANNE! Sua caixa 3D acabou de chegar no trenó express. Toque no pacote para abrir e revelar o drop de Natal!',
                    loadingSteps: [
                        'Validando credencial do Giovanne no Polo Norte...',
                        'Carregando drop exclusivo na caixa 3D do Giovanne...',
                        'Pacote pronto para entrega!'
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

        // Estado privado encapsulado na closure do IIFE (inacessível por variáveis globais)
        const sessionState = {
            profile: null,
            openTimeoutId: null,
            dodgeAttempts: 0,
            inspectorOpen: false
        };

        const isDevToolsProbablyOpen = () => {
            const widthGap = Math.abs(window.outerWidth - window.innerWidth);
            const heightGap = Math.abs(window.outerHeight - window.innerHeight);
            return widthGap > DEVTOOLS_THRESHOLD_PX || heightGap > DEVTOOLS_THRESHOLD_PX;
        };

        const syncInspectorGuardUi = () => {
            const detected = isDevToolsProbablyOpen();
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

        const getChristmasWindowStatus = (nowMs = Date.now()) => {
            if (nowMs < CHRISTMAS_2026_START_MS) {
                return {
                    active: false,
                    reason: 'As credenciais só ficam ativas em 25/12/2026 a partir da meia-noite (00:00).'
                };
            }

            if (nowMs > CHRISTMAS_2026_END_MS) {
                return {
                    active: false,
                    reason: 'A janela de ativação do dia 25/12/2026 já foi encerrada.'
                };
            }

            return {
                active: true,
                reason: 'Credenciais ativas: hoje é 25/12/2026!'
            };
        };

        const refreshScheduleUi = () => {
            const status = getChristmasWindowStatus();
            scheduleStatus.textContent = status.reason;
            scheduleStatus.className = `schedule-status ${status.active ? 'schedule-open' : 'schedule-locked'}`;

            if (!sessionState.profile) {
                systemStatus.textContent = status.active ? 'Natal Ativo' : 'Bloqueado até 25/12 00:00';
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

        const clearPendingOpenTimeout = () => {
            if (sessionState.openTimeoutId !== null) {
                clearTimeout(sessionState.openTimeoutId);
                sessionState.openTimeoutId = null;
            }
        };

        const resetRunawayPixButton = () => {
            sessionState.dodgeAttempts = 0;
            runawayPixButton.style.position = 'relative';
            runawayPixButton.style.left = '0px';
            runawayPixButton.style.top = '0px';
            runawayPixButton.textContent = 'Resgatar PIX de R$ 500,00 💸';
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
                }, 780);
            });
        };

        const resetGiftStages = (profile) => {
            clearPendingOpenTimeout();
            openBoxButton.classList.remove('is-opening');
            openBoxButton.disabled = false;
            giftCtaLabel.textContent = 'Toque na Caixa para Desembrulhar';

            closedGiftStage.classList.remove('hidden');
            openedGiftStage.classList.add('hidden');
            trollOutcome.classList.add('hidden');

            claimPrizeButton.disabled = false;
            claimPrizeButton.textContent = profile.prize.claimLabel;
            trollHeadline.textContent = '';
            trollMessage.textContent = '';
            followUpPunchline.textContent = profile.troll.punchline;
            resetRunawayPixButton();
        };

        const enterGiftScreen = (profile) => {
            sessionState.profile = profile;

            systemStatus.textContent = `Logado: ${profile.displayName}`;
            activeUserBadge.textContent = `Pacote de: ${profile.displayName}`;
            giftGreeting.textContent = profile.greeting;

            resetGiftStages(profile);

            loginSection.classList.add('hidden');
            giftSection.classList.remove('hidden');
            giftSection.scrollIntoView({ behavior: 'smooth' });
        };

        const handleLoginSubmit = async (event) => {
            event.preventDefault();

            try {
                if (syncInspectorGuardUi()) {
                    throw new Error('Feche o F12 antes de tentar fazer login.');
                }

                const windowStatus = getChristmasWindowStatus();
                refreshScheduleUi();

                if (!windowStatus.active) {
                    throw new Error(windowStatus.reason);
                }

                const username = sanitizeLogin(usernameInput.value);
                const password = typeof passwordInput.value === 'string' ? passwordInput.value : '';

                if (!username || !password) {
                    throw new Error('Preencha o usuário e a senha para entrar.');
                }

                if (!GIFT_PROFILES.has(username)) {
                    throw new Error('Credencial não encontrada. Use o login de Lucy ou Giovanne.');
                }

                const profile = GIFT_PROFILES.get(username);
                if (password !== profile.password) {
                    throw new Error('Senha incorreta para esta credencial.');
                }

                loginButton.disabled = true;
                await runUnwrapSequence(profile.loadingSteps);

                loginFeedback.textContent = '';
                loginFeedback.className = 'feedback-banner hidden';

                enterGiftScreen(profile);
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
                giftCtaLabel.textContent = 'Abrindo pacote...';

                const { prize } = sessionState.profile;
                prizeBadge.textContent = prize.badge;
                prizeIcon.textContent = prize.icon;
                prizeTitle.textContent = prize.title;
                prizeDescription.textContent = prize.description;
                claimPrizeButton.textContent = prize.claimLabel;

                clearPendingOpenTimeout();
                sessionState.openTimeoutId = setTimeout(() => {
                    closedGiftStage.classList.add('hidden');
                    openedGiftStage.classList.remove('hidden');
                    sessionState.openTimeoutId = null;
                }, 640);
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

                const { troll } = sessionState.profile;
                trollHeadline.textContent = troll.headline;
                trollMessage.textContent = troll.message;
                followUpPunchline.textContent = troll.punchline;
                resetRunawayPixButton();
                trollOutcome.classList.remove('hidden');

                claimPrizeButton.disabled = true;
                claimPrizeButton.textContent = 'Resgate Trolado 🎁';
            } catch (error) {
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
            runawayPixButton.textContent = taunts[(sessionState.dodgeAttempts - 1) % taunts.length];
        };

        const handleLogout = () => {
            clearPendingOpenTimeout();
            sessionState.profile = null;
            sessionState.dodgeAttempts = 0;
            usernameInput.value = '';
            passwordInput.value = '';

            giftSection.classList.add('hidden');
            loginSection.classList.remove('hidden');
            loginFeedback.textContent = '';
            loginFeedback.className = 'feedback-banner hidden';
            refreshScheduleUi();
        };

        refreshScheduleUi();
        syncInspectorGuardUi();
        setInterval(refreshScheduleUi, 60000);

        window.addEventListener('resize', syncInspectorGuardUi);
        loginForm.addEventListener('submit', handleLoginSubmit);
        openBoxButton.addEventListener('click', handleOpenGiftBox);
        claimPrizeButton.addEventListener('click', handleClaimTroll);
        logoutButton.addEventListener('click', handleLogout);

        runawayPixButton.addEventListener('mouseover', evadePixButton);
        runawayPixButton.addEventListener('touchstart', evadePixButton, { passive: false });
        runawayPixButton.addEventListener('click', evadePixButton);
    });
})();
