(function() {
  const firebaseConfig = {
    apiKey: "AIzaSyAoUWUAJlQXuqNg4p9I-zzIr1YnbQZ3fMM",
    authDomain: "super-26b50.firebaseapp.com",
    databaseURL: "https://super-26b50-default-rtdb.firebaseio.com",
    projectId: "super-26b50",
    storageBucket: "super-26b50.firebasestorage.app",
    messagingSenderId: "56599094149",
    appId: "1:56599094149:web:5effa850b63d7d30f75aec",
    measurementId: "G-SSWBPEF34M"
  };
  try {
    firebase.initializeApp(firebaseConfig);
    if (firebase.analytics) firebase.analytics();
    window.db = firebase.database();
    window.auth = firebase.auth();
    window.firebaseReady = true;
    console.log('✅ Firebase connected!');
  } catch(e) {
    console.log('❌ Firebase error:', e.message);
    window.firebaseReady = false;
  }
})();

(function () {
  var demoAvatars = ['👨🏻','👩🏻','🧑🏽','👨🏾','👩🏼','🧔🏻','👨🏼','👩🏽','🧑🏻','👨🏽','👩🏾','🧑🏼'];
  var demoCount = 1;
  var badgeTimer = null;
  function renderPlayerBadge() {
    var avatarList = document.getElementById('funUserAvatars');
    var totalLabel = document.getElementById('funUserTotal');
    if (!avatarList || !totalLabel) return;
    avatarList.textContent = '';
    for (var i = 0; i < 2; i++) {
      var avatar = document.createElement('span');
      avatar.className = 'fun-player-avatar';
      avatar.textContent = demoAvatars[(i + Math.floor(Date.now() / 1200)) % demoAvatars.length];
      avatar.title = 'Simulated game bot';
      avatarList.appendChild(avatar);
    }
    totalLabel.textContent = String(demoCount);
    var badge = avatarList.parentElement;
    if (badge) badge.setAttribute('aria-label', demoCount + ' simulated game bots');
  }
  function beginNextRoundCount() {
    if (badgeTimer) window.clearInterval(badgeTimer);
    demoCount = 1;
    renderPlayerBadge();
    badgeTimer = window.setInterval(function () {
      if (demoCount >= 120) {
        window.clearInterval(badgeTimer);
        badgeTimer = null;
        return;
      }
      demoCount += 1;
      renderPlayerBadge();
      if (demoCount >= 120) {
        window.clearInterval(badgeTimer);
        badgeTimer = null;
      }
    }, 250);
  }
  function startPlayerBadge() {
    renderPlayerBadge();
    var countdownOverlay = document.getElementById('countdownOverlay');
    if (countdownOverlay) {
      var wasHidden = countdownOverlay.classList.contains('hidden');
      var observer = new MutationObserver(function () {
        var isHidden = countdownOverlay.classList.contains('hidden');
        if (wasHidden && !isHidden) beginNextRoundCount();
        wasHidden = isHidden;
      });
      observer.observe(countdownOverlay, { attributes: true, attributeFilter: ['class'] });
    }
    // Start the initial round's count; it will stop at 120 and restart only
    // when the next round countdown begins.
    beginNextRoundCount();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startPlayerBadge);
  else startPlayerBadge();
})();

(function() {
  var bgMusic = document.getElementById('bgMusic');
  var musicMuted = false;
  bgMusic.volume = 0.5;
  function playMusic() {
    if (musicMuted || !bgMusic.paused) return;
    var p = bgMusic.play();
    if (p !== undefined) {
      p.then(function() { console.log('✅ MUSIC PLAYING'); })
       .catch(function(e) { console.log('❌ blocked:', e.message); });
    }
  }
  var events = ['click','touchstart','touchend','pointerdown','mousedown','keydown','scroll'];
  events.forEach(function(ev) {
    document.addEventListener(ev, playMusic, { passive: true, capture: true });
    window.addEventListener(ev, playMusic, { passive: true, capture: true });
  });
  setInterval(playMusic, 1000);
  console.log('🎵 Music system ready');
})();

(function() {
  'use strict';

  // ⚡ INSTANT START - No loading screen
  initGame();

  function initGame() {

  const CONFIG = {
    startingBalance: 0,
    signupBonus: 50,
    countdownSeconds: 5,
    minBet: 1,
    maxBet: 10000,
    historySize: 15,
    noBetCrashSeconds: 10,
    minWithdrawal: 120,
    withdrawalCooldown: 24 * 60 * 60 * 1000
  };


  const MALE_AVATARS = [
    '👨','👨‍🦰','👨‍🦱','👨‍🦳','👨‍🦲','🧔','🧔‍♂️','👦','👴','👱‍♂️',
    '👮‍♂️','👷‍♂️','💂‍♂️','🕵️‍♂️','👨‍⚕️','👨‍🌾','👨‍🍳','👨‍🎓','👨‍🎤','👨‍💻'
  ];
  const FEMALE_AVATARS = [
    '👩','👩‍🦰','👩‍🦱','👩‍🦳','👩‍🦲','👧','👵','👱‍♀️','👰','👸',
    '👩‍⚕️','👩‍🏫','👩‍🍳','👩‍🎓','👩‍🎤','👩‍💻','👩‍🚀','👩‍✈️','💃','🧕'
  ];
  const FUN_AVATARS = [
    '🦁','🐯','🐶','🐱','🐼','🦊','🐻','🐨','🐸','🐵',
    '🦄','🐲','🦅','🦉','🐺','🦈','🐙','🦖','👽','🤖',
    '😎','🤠','🥷','🦸','🦹','🧙','🧚','🧛','🎃','👻'
  ];
  const ALL_AVATARS = {
    male: MALE_AVATARS,
    female: FEMALE_AVATARS,
    fun: FUN_AVATARS
  };

  const CURRENCIES = {
    INR: { symbol: 'INR', rate: 83.5 },
    USD: { symbol: 'USD', rate: 1 },
    EUR: { symbol: 'EUR', rate: 0.92 },
    GBP: { symbol: 'GBP', rate: 0.79 },
    PKR: { symbol: 'PKR', rate: 278 },
    BDT: { symbol: 'BDT', rate: 110 },
    NGN: { symbol: 'NGN', rate: 1550 },
    BRL: { symbol: 'BRL', rate: 5.0 },
    IDR: { symbol: 'IDR', rate: 15800 },
    PHP: { symbol: 'PHP', rate: 56 }
  };

  const state = {
    balance: CONFIG.startingBalance,
    currency: 'INR',
    phase: 'idle',
    multiplier: 1.00,
    crashPoint: 1.00,
    forcedCrashPoint: 0,
    countdown: CONFIG.countdownSeconds,
    history: [1.34, 8.45, 1.81, 1.61, 1.29, 1.60, 2.26, 1.30],
    panels: {
      1: { bet: 0, active: false, cashedOut: false, btnMode: 'bet' },
      2: { bet: 0, active: false, cashedOut: false, btnMode: 'bet' }
    },
    isAdmin: false,
    user: null,
    qrCode: { url: '', upi: '' },
    selectedPackage: 0,
    proofDataUrl: null,
    profile: {
      avatar: '👨',
      avatarType: 'emoji',
      gender: 'male',
      customImage: null
    },
    activeBets: [],
    previousBets: [],
    currentBetListTab: 'all',
    lastWithdrawalTime: 0,
    withdrawalCooldownEnd: 0
  };

  const $ = id => document.getElementById(id);
  const balanceDisplay = $('balanceDisplay');
  const currencySymbol = $('currencySymbol');
  const currencySelect = $('currencySelect');
  const multiplierEl = $('multiplier');
  const statusText = $('statusText');
  const historyBar = $('historyBar');
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d');
  const countdownOverlay = $('countdownOverlay');
  const countdownNum = $('countdownNum');
  const toast = $('toast');
  const gameArea = $('gameArea');
  const authModal = $('authModal');
  const authModalBox = $('authModalBox');
  const betListPanel = $('betListPanel');
  const betListBody = $('betListBody');
  const betListHeader = $('betListHeader');

  const panels = {
    1: { root: $('panel1'), input: $('betInput1'), btn: $('actionBtn1'), sub: $('subBtn1') },
    2: { root: $('panel2'), input: $('betInput2'), btn: $('actionBtn2'), sub: $('subBtn2') }
  };

  let canvasW = 0, canvasH = 0;
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const banner = canvas.parentElement.querySelector('.fun-mode-banner');
    const bannerHeight = banner ? banner.getBoundingClientRect().height : 0;
    const dpr = window.devicePixelRatio || 1;
    const drawHeight = Math.max(1, rect.height - bannerHeight);
    canvas.width = rect.width * dpr;
    canvas.height = drawHeight * dpr;
    canvas.style.left = '0px';
    canvas.style.top = bannerHeight + 'px';
    canvas.style.width = rect.width + 'px';
    canvas.style.height = drawHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvasW = rect.width;
    canvasH = drawHeight;
  }
  window.addEventListener('resize', resizeCanvas);

  let audioCtx = null;
  function initAudio() {
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }
  function beep(freq, dur, type, vol) {
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol || 0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch(e) {}
  }
  const SFX = {
    tick:    () => beep(700, 0.03, 'square', 0.02),
    cashout: () => { beep(880, 0.1, 'sine', 0.09); setTimeout(() => beep(1320, 0.15, 'sine', 0.09), 80); },
    crash:   () => {
      // Original Aviator-style descending crash swoosh and impact.
      if (!audioCtx) return;
      try {
        const now = audioCtx.currentTime;
        const sweep = audioCtx.createOscillator();
        const sweepGain = audioCtx.createGain();
        sweep.type = 'sawtooth';
        sweep.frequency.setValueAtTime(520, now);
        sweep.frequency.exponentialRampToValueAtTime(58, now + 0.62);
        sweepGain.gain.setValueAtTime(0.0001, now);
        sweepGain.gain.linearRampToValueAtTime(0.26, now + 0.06);
        sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
        sweep.connect(sweepGain).connect(audioCtx.destination);
        sweep.start(now);
        sweep.stop(now + 0.7);

        const impact = audioCtx.createOscillator();
        const impactGain = audioCtx.createGain();
        impact.type = 'triangle';
        impact.frequency.setValueAtTime(105, now + 0.12);
        impact.frequency.exponentialRampToValueAtTime(38, now + 0.58);
        impactGain.gain.setValueAtTime(0.0001, now + 0.12);
        impactGain.gain.linearRampToValueAtTime(0.34, now + 0.15);
        impactGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
        impact.connect(impactGain).connect(audioCtx.destination);
        impact.start(now + 0.12);
        impact.stop(now + 0.64);
      } catch(e) {
        beep(180, 0.35, 'sawtooth', 0.22);
        setTimeout(() => beep(100, 0.5, 'sawtooth', 0.2), 120);
      }
    },
    count:   () => beep(550, 0.08, 'sine', 0.05),
    bet:     () => beep(750, 0.07, 'sine', 0.06),
    coin:    () => beep(1200, 0.05, 'sine', 0.04)
  };

  function fbSaveBet(panelId, amount, balance) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('bets').push({
        panel: panelId, amount: amount, balance: balance,
        currency: state.currency,
        userId: state.user ? state.user.uid : 'guest',
        userEmail: state.user ? state.user.email : 'guest',
        timestamp: Date.now(), game: 'aviator'
      });
    } catch(e) { console.log('FB bet save error:', e); }
  }
  function fbSaveCashout(panelId, bet, multiplier, win) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('cashouts').push({
        panel: panelId, bet: bet, multiplier: multiplier,
        win: win, currency: state.currency,
        userId: state.user ? state.user.uid : 'guest',
        userEmail: state.user ? state.user.email : 'guest',
        timestamp: Date.now(), game: 'aviator'
      });
    } catch(e) { console.log('FB cashout save error:', e); }
  }
  function fbSaveRound(crashPoint) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('rounds').push({
        crashPoint: crashPoint, timestamp: Date.now(), game: 'aviator'
      });
    } catch(e) { console.log('FB round save error:', e); }
  }
  function fbSaveBalance(balance) {
    if (!window.firebaseReady || !window.db) return;
    try {
      if (state.user) {
        window.db.ref('users/' + state.user.uid + '/balance').set({
          amount: balance, currency: state.currency, timestamp: Date.now()
        });
      }
    } catch(e) { console.log('FB balance save error:', e); }
  }
  function fbSaveAdminAction(action, data) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('admin_logs').push({
        action: action, data: data, timestamp: Date.now()
      });
    } catch(e) { console.log('FB admin save error:', e); }
  }
  function fbSaveUserProfile(uid, name, email) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('users/' + uid + '/profile').set({
        name: name, email: email, createdAt: Date.now()
      });
    } catch(e) { console.log('FB user save error:', e); }
  }

  function fbSaveProfile(uid, profileData) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('users/' + uid + '/profile_avatar').set({
        avatar: profileData.avatar,
        avatarType: profileData.avatarType,
        gender: profileData.gender,
        customImage: profileData.customImage || null,
        updatedAt: Date.now()
      });
      if (window.auth && window.auth.currentUser && window.auth.currentUser.uid === uid) {
        window.db.ref('presence/' + uid).update({
          avatar: profileData.avatar || '👤',
          avatarType: profileData.avatarType || 'emoji',
          customImage: profileData.customImage || null
        }).catch(err => console.warn('Presence avatar update failed:', err));
      }
    } catch(e) { console.log('FB profile save error:', e); }
  }

  function fbLoadProfile(uid) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('users/' + uid + '/profile_avatar').once('value').then(snap => {
        const data = snap.val();
        if (data) {
          state.profile.avatar = data.avatar || '👨';
          state.profile.avatarType = data.avatarType || 'emoji';
          state.profile.gender = data.gender || 'male';
          state.profile.customImage = data.customImage || null;
          if (state.user && state.user.uid === uid && window.db) {
            window.db.ref('presence/' + uid).update({
              name: state.user.displayName || (state.user.email ? state.user.email.split('@')[0] : 'Player'),
              avatar: state.profile.avatar || '👤',
              avatarType: state.profile.avatarType || 'emoji',
              customImage: state.profile.customImage || null
            }).catch(err => console.warn('Presence avatar update failed:', err));
          }
        }
      });
    } catch(e) { console.log('FB profile load error:', e); }
  }

  function getAvatarDisplay() {
    if (state.profile.avatarType === 'image' && state.profile.customImage) {
      return '<img src="' + state.profile.customImage + '" alt="avatar">';
    }
    return state.profile.avatar || '👨';
  }

  function getAvatarHTML(userInfo) {
    if (userInfo.avatarType === 'image' && userInfo.customImage) {
      return '<img src="' + userInfo.customImage + '" alt="av">';
    }
    return userInfo.avatar || '👤';
  }

  function buildUserInfo() {
    if (!state.user) {
      return {
        userId: 'guest',
        userName: 'Guest',
        userEmail: 'guest',
        avatar: '👤',
        avatarType: 'emoji',
        customImage: null
      };
    }
    return {
      userId: state.user.uid,
      userName: state.user.displayName || (state.user.email ? state.user.email.split('@')[0] : 'User'),
      userEmail: state.user.email,
      avatar: state.profile.avatar,
      avatarType: state.profile.avatarType,
      customImage: state.profile.customImage
    };
  }

  function addActiveBet(panelId, amountUSD) {
    const userInfo = buildUserInfo();
    const betEntry = {
      id: 'bet_' + Date.now() + '_' + panelId,
      userId: userInfo.userId,
      userName: userInfo.userName,
      userEmail: userInfo.userEmail,
      avatar: userInfo.avatar,
      avatarType: userInfo.avatarType,
      customImage: userInfo.customImage,
      amount: amountUSD,
      currency: state.currency,
      status: 'active',
      cashoutMultiplier: 0,
      winAmount: 0,
      timestamp: Date.now()
    };
    state.activeBets.push(betEntry);
    renderBetList();
  }

  function markBetCashed(amountUSD) {
    if (!state.user) return;
    const uid = state.user.uid;
    for (let i = state.activeBets.length - 1; i >= 0; i--) {
      const b = state.activeBets[i];
      if (b.userId === uid && b.status === 'active') {
        b.status = 'cashed';
        b.cashoutMultiplier = state.multiplier;
        b.winAmount = amountUSD * state.multiplier;
        break;
      }
    }
    renderBetList();
  }

  function handleCrashBetList() {
    state.activeBets.forEach(b => {
      if (b.status === 'cashed') {
        state.previousBets.unshift(b);
      }
    });
    if (state.previousBets.length > 30) state.previousBets = state.previousBets.slice(0, 30);
    state.activeBets = [];
    if (state.currentBetListTab === 'prev') renderBetList();
  }

  function clearActiveBets() {
    state.activeBets = [];
    renderBetList();
  }

  // ===== FAKE BOT USERS GENERATOR (1000 users for All Bets) =====
  function generateFakeBets() {
    const fakeNames = [
      'Rahul_Kumar', 'Priya_Sharma', 'Amit_Singh', 'Sneha_Patel', 'Vikram_Roy',
      'Anjali_Verma', 'Rohit_Gupta', 'Pooja_Mehta', 'Suresh_Yadav', 'Neha_Jain',
      'Arjun_Reddy', 'Kavita_Nair', 'Manish_Tiwari', 'Divya_Joshi', 'Rajesh_Chauhan',
      'Sunita_Devi', 'Karan_Malhotra', 'Ritu_Agarwal', 'Deepak_Mishra', 'Shreya_Bose',
      'Aakash_Saxena', 'Meera_Pillai', 'Nitin_Deshmukh', 'Swati_Kulkarni', 'Varun_Bhatia',
      'Ishita_Chatterjee', 'Harsh_Pandey', 'Tanvi_Desai', 'Siddharth_Rao', 'Nisha_Kapoor',
      'Aman_Joshi', 'Payal_Gupta', 'Vivek_Mishra', 'Riya_Singh', 'Abhishek_Yadav',
      'Shruti_Verma', 'Pankaj_Tiwari', 'Ananya_Reddy', 'Mohit_Agarwal', 'Preeti_Sharma',
      'Akash_Chopra', 'Bhavna_Rathore', 'Chirag_Bansal', 'Dhruv_Kapoor', 'Esha_Singh',
      'Farhan_Khan', 'Gaurav_Shah', 'Hina_Malik', 'Imran_Sheikh', 'Jaya_Trivedi',
      'Kiran_Kumar', 'Lata_Menon', 'Manoj_Patil', 'Nandini_Rao', 'Om_Prakash',
      'Priti_Desai', 'Qasim_Ali', 'Rani_Mukherjee', 'Sameer_Khan', 'Tina_Ahuja',
      'Umesh_Gupta', 'Vandana_Iyer', 'Wasim_Akram', 'Xenia_Fernandes', 'Yash_Thakur',
      'Zara_Sheikh', 'Anil_Kapoor', 'Bharti_Joshi', 'Chetan_Bhagat', 'Dipika_Padukone',
      'Esha_Gupta', 'Faisal_Khan', 'Gitanjali_Rao', 'Hrithik_Roshan', 'Isha_Ambani',
      'Juhi_Chawla', 'Kareena_Kapoor', 'Lakshmi_Menon', 'Madhuri_Dixit', 'Neeraj_Chopra',
      'Ojas_Rawat', 'Pooja_Hegde', 'Radhika_Apte', 'Sanya_Malhotra', 'Tara_Sutaria',
      'Urvashi_Rautela', 'Varun_Dhawan', 'Wamiqa_Gabbi', 'Yami_Gautam', 'Zoya_Akhtar'
    ];
    const fakeAvatars = ['👨','👩','🧔','👧','👱‍♂️','👱‍♀️','👨‍💻','👩‍💻','🦁','🐯','🐼','🦊','🐻','😎','🤠','🥷','🦸','🧙','👽','🤖','👨‍🦰','👩‍🦰','👨‍🦱','👩‍🦱','🧑','👦','👧'];
    
    const fakes = [];
    const count = 1000; // ✅ 1000 fake users
    
    for (let i = 0; i < count; i++) {
      const name = fakeNames[Math.floor(Math.random() * fakeNames.length)] + (Math.floor(Math.random() * 999) + 1);
      const avatar = fakeAvatars[Math.floor(Math.random() * fakeAvatars.length)];
      const betAmount = Math.round((5 + Math.random() * 495) * 100) / 100;
      const isCashed = Math.random() < 0.65;
      let cashoutMul = 0;
      let winAmount = 0;
      
      if (isCashed) {
        if (state.phase === 'flying') {
          cashoutMul = Math.round((1.01 + Math.random() * (state.multiplier - 1.01)) * 100) / 100;
          if (cashoutMul < 1.01) cashoutMul = 1.01;
          if (cashoutMul > state.multiplier) cashoutMul = state.multiplier;
        } else {
          cashoutMul = Math.round((1.01 + Math.random() * 9) * 100) / 100;
        }
        winAmount = betAmount * cashoutMul;
      }
      
      fakes.push({
        id: 'fake_' + i + '_' + Date.now(),
        userId: 'fake_' + i,
        userName: name,
        avatar: avatar,
        avatarType: 'emoji',
        customImage: null,
        amount: betAmount / 83.5,
        currency: 'INR',
        status: isCashed ? 'cashed' : 'active',
        cashoutMultiplier: cashoutMul,
        winAmount: winAmount / 83.5,
        timestamp: Date.now() - Math.floor(Math.random() * 5000),
        isFake: true
      });
    }
    
    fakes.sort((a, b) => {
      if (a.status === 'active' && b.status !== 'active') return -1;
      if (a.status !== 'active' && b.status === 'active') return 1;
      return b.timestamp - a.timestamp;
    });
    
    return fakes;
  }

  // ===== FAKE USERS FOR PREVIOUS TAB =====
  function generateFakePreviousBets() {
    const fakeNames = [
      'Rahul_Kumar', 'Priya_Sharma', 'Amit_Singh', 'Sneha_Patel', 'Vikram_Roy',
      'Anjali_Verma', 'Rohit_Gupta', 'Pooja_Mehta', 'Suresh_Yadav', 'Neha_Jain',
      'Arjun_Reddy', 'Kavita_Nair', 'Manish_Tiwari', 'Divya_Joshi', 'Rajesh_Chauhan',
      'Sunita_Devi', 'Karan_Malhotra', 'Ritu_Agarwal', 'Deepak_Mishra', 'Shreya_Bose',
      'Aakash_Saxena', 'Meera_Pillai', 'Nitin_Deshmukh', 'Swati_Kulkarni', 'Varun_Bhatia',
      'Ishita_Chatterjee', 'Harsh_Pandey', 'Tanvi_Desai', 'Siddharth_Rao', 'Nisha_Kapoor'
    ];
    const fakeAvatars = ['👨','👩','🧔','👧','👱‍♂️','👱‍♀️','👨‍💻','👩‍💻','🦁','🐯','🐼','🦊','🐻','😎','🤠','🥷','🦸','🧙','👽','🤖'];
    
    const fakes = [];
    const count = 30;
    
    for (let i = 0; i < count; i++) {
      const name = fakeNames[Math.floor(Math.random() * fakeNames.length)] + (Math.floor(Math.random() * 99) + 1);
      const avatar = fakeAvatars[Math.floor(Math.random() * fakeAvatars.length)];
      const betAmount = Math.round((5 + Math.random() * 495) * 100) / 100;
      const cashoutMul = Math.round((1.01 + Math.random() * 15) * 100) / 100;
      const winAmount = betAmount * cashoutMul;
      
      fakes.push({
        id: 'fakeprev_' + i + '_' + Date.now(),
        userId: 'fakeprev_' + i,
        userName: name,
        avatar: avatar,
        avatarType: 'emoji',
        customImage: null,
        amount: betAmount / 83.5,
        currency: 'INR',
        status: 'cashed',
        cashoutMultiplier: cashoutMul,
        winAmount: winAmount / 83.5,
        timestamp: Date.now() - Math.floor(Math.random() * 60000),
        isFake: true
      });
    }
    
    fakes.sort((a, b) => b.winAmount - a.winAmount);
    return fakes;
  }

  // ===== FAKE USERS FOR TOP TAB =====
  function generateFakeTopBets() {
    const fakeNames = [
      'Rahul_Kumar', 'Priya_Sharma', 'Amit_Singh', 'Sneha_Patel', 'Vikram_Roy',
      'Anjali_Verma', 'Rohit_Gupta', 'Pooja_Mehta', 'Suresh_Yadav', 'Neha_Jain',
      'Arjun_Reddy', 'Kavita_Nair', 'Manish_Tiwari', 'Divya_Joshi', 'Rajesh_Chauhan'
    ];
    const fakeAvatars = ['👨','👩','🧔','👧','👱‍♂️','👱‍♀️','👨‍💻','👩‍💻','🦁','🐯','🐼','🦊','🐻','😎','🤠','🥷','🦸','🧙','👽','🤖'];
    
    const fakes = [];
    const count = 3;
    
    for (let i = 0; i < count; i++) {
      const name = fakeNames[Math.floor(Math.random() * fakeNames.length)] + (Math.floor(Math.random() * 99) + 1);
      const avatar = fakeAvatars[Math.floor(Math.random() * fakeAvatars.length)];
      const betAmount = Math.round((100 + Math.random() * 900) * 100) / 100;
      const cashoutMul = Math.round((3 + Math.random() * 27) * 100) / 100;
      const winAmount = betAmount * cashoutMul;
      
      fakes.push({
        id: 'faketop_' + i + '_' + Date.now(),
        userId: 'faketop_' + i,
        userName: name,
        avatar: avatar,
        avatarType: 'emoji',
        customImage: null,
        amount: betAmount / 83.5,
        currency: 'INR',
        status: 'cashed',
        cashoutMultiplier: cashoutMul,
        winAmount: winAmount / 83.5,
        timestamp: Date.now() - Math.floor(Math.random() * 30000),
        isFake: true
      });
    }
    
    fakes.sort((a, b) => b.winAmount - a.winAmount);
    return fakes;
  }

  function renderBetList() {
    const tab = state.currentBetListTab;
    betListBody.innerHTML = '';

    if (tab === 'all') {
      betListHeader.innerHTML = `
        <div class="col">Player</div>
        <div class="col">Bet</div>
        <div class="col">Cash Out</div>
      `;
      
      const fakeBets = generateFakeBets();
      const allBets = [...state.activeBets, ...fakeBets];
      
      const sorted = allBets.sort((a, b) => {
        const aReal = !a.isFake;
        const bReal = !b.isFake;
        if (aReal && !bReal) return -1;
        if (!aReal && bReal) return 1;
        
        if (a.status === 'active' && b.status !== 'active') return -1;
        if (a.status !== 'active' && b.status === 'active') return 1;
        return b.timestamp - a.timestamp;
      });
      
      sorted.forEach(b => {
        const isUser = state.user && b.userId === state.user.uid;
        const row = document.createElement('div');
        row.className = 'bet-list-row' + (isUser ? ' user-row' : '') + (b.status === 'cashed' ? ' cashed' : '');
        const displayAmount = convertToDisplay(b.amount);
        let cashoutHTML = '';
        
        if (b.status === 'active') {
          if (state.phase === 'flying') {
            const potential = convertToDisplay(b.amount * state.multiplier);
            cashoutHTML = '<span class="bl-cashout waiting">' + formatNum(potential) + ' ' + state.currency + '</span>';
          } else {
            cashoutHTML = '<span class="bl-cashout waiting">—</span>';
          }
        } else if (b.status === 'cashed') {
          cashoutHTML = '<span class="bl-cashout win">' + formatNum(convertToDisplay(b.winAmount)) + ' ' + state.currency + '</span>';
        }
        
        row.innerHTML = `
          <div class="bl-user">
            <div class="bl-avatar">${b.avatar || '👤'}</div>
            <div class="bl-name">${isUser ? '⭐ ' : ''}${escapeHtml(b.userName)}</div>
          </div>
          <div class="bl-bet">${formatNum(displayAmount)}</div>
          ${cashoutHTML}
        `;
        betListBody.appendChild(row);
      });
    } else if (tab === 'prev') {
      betListHeader.innerHTML = `
        <div class="col">Player</div>
        <div class="col">Bet</div>
        <div class="col">Cashed Out</div>
      `;
      
      const realPrev = state.previousBets.filter(b => b.status === 'cashed');
      const fakePrev = generateFakePreviousBets();
      const allPrev = [...realPrev, ...fakePrev];
      
      const sorted = allPrev.sort((a, b) => {
        const aReal = !a.isFake;
        const bReal = !b.isFake;
        if (aReal && !bReal) return -1;
        if (!aReal && bReal) return 1;
        return b.winAmount - a.winAmount;
      });
      
      if (sorted.length === 0) {
        betListBody.innerHTML = '<div class="bet-list-empty">No successful cashouts yet<br>Only cashed out bets show here</div>';
        return;
      }
      
      sorted.slice(0, 30).forEach(b => {
        const isUser = state.user && b.userId === state.user.uid;
        const row = document.createElement('div');
        row.className = 'bet-list-row cashed' + (isUser ? ' user-row' : '');
        row.innerHTML = `
          <div class="bl-user">
            <div class="bl-avatar">${b.avatar || '👤'}</div>
            <div class="bl-name">${isUser ? '⭐ ' : ''}${escapeHtml(b.userName)}</div>
          </div>
          <div class="bl-bet">${formatNum(convertToDisplay(b.amount))}</div>
          <div class="bl-cashout win">${formatNum(convertToDisplay(b.winAmount))} <span style="font-size:9px;opacity:0.8;">@${b.cashoutMultiplier.toFixed(2)}x</span></div>
        `;
        betListBody.appendChild(row);
      });
    } else if (tab === 'top') {
      betListHeader.innerHTML = `
        <div class="col">Player</div>
        <div class="col">Bet</div>
        <div class="col">Won</div>
      `;
      
      const allCashed = [...state.activeBets.filter(b => b.status === 'cashed'), ...state.previousBets];
      const seen = new Set();
      const uniqueReal = [];
      allCashed.forEach(b => {
        if (!seen.has(b.id)) { seen.add(b.id); uniqueReal.push(b); }
      });
      const realTop = uniqueReal.sort((a, b) => b.winAmount - a.winAmount).slice(0, 3);
      
      const fakeTop = generateFakeTopBets();
      
      const realTopSorted = realTop.sort((a, b) => b.winAmount - a.winAmount);
      const fakeTopSorted = fakeTop.sort((a, b) => b.winAmount - a.winAmount);
      
      const merged = [...realTopSorted, ...fakeTopSorted].slice(0, 3);
      merged.sort((a, b) => b.winAmount - a.winAmount);
      
      if (merged.length === 0) {
        betListBody.innerHTML = '<div class="bet-list-empty">🏆 No winners yet<br>Top 3 will show here!</div>';
        return;
      }
      
      merged.forEach((b, idx) => {
        const isUser = state.user && b.userId === state.user.uid;
        const rank = idx + 1;
        const row = document.createElement('div');
        row.className = 'bet-list-row top-row-' + rank + (isUser ? ' user-row' : '');
        row.innerHTML = `
          <div class="bl-user">
            <span class="top-rank-badge rank${rank}">${rank}</span>
            <div class="bl-avatar">${b.avatar || '👤'}</div>
            <div class="bl-name">${isUser ? '⭐ ' : ''}${escapeHtml(b.userName)}</div>
          </div>
          <div class="bl-bet">${formatNum(convertToDisplay(b.amount))}</div>
          <div class="bl-cashout win">${formatNum(convertToDisplay(b.winAmount))} <span style="font-size:9px;opacity:0.8;">@${b.cashoutMultiplier.toFixed(2)}x</span></div>
        `;
        betListBody.appendChild(row);
      });
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function getAccountAvatarMarkup(user) {
    const photo = user && user.photoURL;
    if (photo) {
      return '<img src="' + escapeHtml(photo) + '" alt="Account photo" referrerpolicy="no-referrer">';
    }
    return escapeHtml(((user && user.email) || 'U').trim().charAt(0).toUpperCase() || 'U');
  }

  function bindAccountPhotoFallback(container) {
    const img = container && container.querySelector('img');
    if (!img) return;
    img.addEventListener('error', () => {
      const initial = ((state.user && state.user.email) || 'U').trim().charAt(0).toUpperCase() || 'U';
      container.textContent = initial;
    }, { once: true });
  }

  function updateHeaderAccountButton() {
    const btn = $('headerSignupBtn');
    if (!btn) return;
    if (!state.user) {
      btn.classList.remove('logged-in', 'account-avatar');
      btn.textContent = 'SIGNUP';
      btn.removeAttribute('aria-label');
      btn.title = 'Signup';
      return;
    }
    btn.classList.add('logged-in', 'account-avatar');
    btn.innerHTML = getAccountAvatarMarkup(state.user);
    bindAccountPhotoFallback(btn);
    btn.setAttribute('aria-label', 'My Account');
    btn.title = 'My Account';
  }

  function openProfileModal() {
    const modal = $('profileModal');
    const box = $('profileModalBox');
    if (!state.user) {
      modal.classList.remove('show');
      openAuthModal('register');
      return;
    }
    const name = state.user.displayName || (state.user.email ? state.user.email.split('@')[0] : 'User');
    const email = state.user.email || '';
    box.innerHTML = `
      <h2>👤 My Account</h2>
      <div class="profile-header">
        <div class="profile-avatar-big" id="profileAvatarBig">${getAccountAvatarMarkup(state.user)}</div>
        <div class="profile-name">${escapeHtml(name)}</div>
        <div class="profile-email">${escapeHtml(email)}</div>
      </div>
      <div class="profile-stats">
        <div class="profile-stat">
          <div class="stat-label">Balance</div>
          <div class="stat-value">₹${formatNum(convertToDisplay(state.balance))}</div>
        </div>
        <button class="profile-stat profile-action-stat" id="profileRechargeBtn" type="button">
          <div class="stat-label">💳 Recharge</div>
          <div class="stat-value">Add Balance</div>
        </button>
        <button class="profile-stat profile-action-stat" id="profileWithdrawBtn" type="button">
          <div class="stat-label">💸 Withdrawal</div>
          <div class="stat-value">Request</div>
        </button>
        <button class="profile-stat profile-action-stat" id="profileReferBtn" type="button">
          <div class="stat-label">🤝 Refer</div>
          <div class="stat-value">Invite Friends</div>
        </button>
      </div>
      <button class="modal-btn ghost" id="profileCloseBtn">Close</button>
    `;
    $('profileCloseBtn').onclick = () => modal.classList.remove('show');
    $('profileRechargeBtn').addEventListener('click', () => {
      modal.classList.remove('show');
      showRechargeModal();
    });
    $('profileWithdrawBtn').addEventListener('click', openWithdrawalModal);
    $('profileReferBtn').addEventListener('click', () => {
      const referralUrl = window.location.href.split('#')[0].split('?')[0] + '?ref=' + encodeURIComponent(state.user.uid);
      $('referralLinkField').value = referralUrl;
      modal.classList.remove('show');
      $('referModal').classList.add('show');
    });
    bindAccountPhotoFallback($('profileAvatarBig'));
    modal.classList.add('show');
  }

  function renderAvatarGrid(type) {
    const grid = $('avatarGrid');
    if (!grid) return;

    if (type === 'custom') {
      grid.innerHTML = `
        <div class="custom-upload-area" style="grid-column: 1 / -1;">
          ${state.profile.customImage ? `
            <div style="text-align:center;margin-bottom:12px;">
              <img src="${state.profile.customImage}" style="width:100px;height:100px;border-radius:50%;object-fit:cover;border:3px solid #16a34a;">
            </div>
          ` : ''}
          <button class="custom-upload-btn" id="customUploadBtn">
            <span class="icon">📷</span>
            ${state.profile.customImage ? 'Change Photo' : 'Upload Photo'}
          </button>
          <input type="file" id="customAvatarInput" accept="image/*" style="display:none;">
          ${state.profile.customImage ? `
            <button class="modal-btn danger" id="removeCustomAvatar" style="margin-top:8px;">🗑️ Remove Photo</button>
          ` : ''}
        </div>
      `;
      const uploadBtn = $('customUploadBtn');
      const fileInput = $('customAvatarInput');
      uploadBtn.onclick = () => fileInput.click();
      fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
          showToast('❌ Max 2MB', 'lose');
          return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            const size = Math.min(img.width, img.height);
            const c = document.createElement('canvas');
            c.width = 200; c.height = 200;
            const cx = c.getContext('2d');
            cx.drawImage(
              img,
              (img.width - size) / 2, (img.height - size) / 2, size, size,
              0, 0, 200, 200
            );
            state.profile.customImage = c.toDataURL('image/jpeg', 0.85);
            state.profile.avatarType = 'image';
            renderAvatarGrid('custom');
            const bigAv = $('profileAvatarBig');
            if (bigAv) bigAv.innerHTML = getAvatarDisplay();
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      };

      if ($('removeCustomAvatar')) {
        $('removeCustomAvatar').onclick = () => {
          state.profile.customImage = null;
          state.profile.avatarType = 'emoji';
          state.profile.avatar = state.profile.gender === 'female' ? '👩' : (state.profile.gender === 'fun' ? '🦁' : '👨');
          renderAvatarGrid('custom');
          const bigAv = $('profileAvatarBig');
          if (bigAv) bigAv.innerHTML = getAvatarDisplay();
        };
      }
      return;
    }

    const list = ALL_AVATARS[type] || MALE_AVATARS;
    grid.innerHTML = '';
    list.forEach(emoji => {
      const item = document.createElement('div');
      item.className = 'avatar-item';
      item.textContent = emoji;
      if (state.profile.avatarType === 'emoji' && state.profile.avatar === emoji) {
        item.classList.add('selected');
      }
      item.onclick = () => {
        grid.querySelectorAll('.avatar-item').forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');
        state.profile.avatar = emoji;
        state.profile.avatarType = 'emoji';
        const bigAv = $('profileAvatarBig');
        if (bigAv) bigAv.innerHTML = getAvatarDisplay();
      };
      grid.appendChild(item);
    });
  }

  function fbLoadUserData(uid) {
    if (!window.firebaseReady || !window.db) return;
    try {
      window.db.ref('users/' + uid + '/balance').once('value').then(snap => {
        const data = snap.val();
        if (data && typeof data.amount === 'number') {
          state.balance = data.amount;
          if (data.currency && CURRENCIES[data.currency]) {
            state.currency = data.currency;
            currencySelect.value = state.currency;
          }
          updateBalanceUI();
          refreshAllPanelUI();
        }
      });
      window.db.ref('users/' + uid + '/withdrawal').once('value').then(snap => {
        const data = snap.val();
        if (data) {
          state.lastWithdrawalTime = data.lastWithdrawal || 0;
          state.withdrawalCooldownEnd = data.cooldownEnd || 0;
        }
        updateWithdrawButtonUI();
      });
      fbLoadProfile(uid);
    } catch(e) { console.log('FB load user error:', e); }
  }

  function fbLoadQrCode() {
    if (!window.firebaseReady || !window.db) return;
    window.db.ref('settings/qrCode').once('value').then(snap => {
      const data = snap.val();
      if (data) {
        state.qrCode.url = data.url || '';
        state.qrCode.upi = data.upi || '';
      }
      updateQrPreview();
    }).catch(e => console.log('QR load error:', e));
  }

  function fbSaveQrCode(url, upi) {
    if (!window.firebaseReady || !window.db) return;
    window.db.ref('settings/qrCode').set({
      url: url, upi: upi, updatedAt: Date.now()
    }).then(() => {
      state.qrCode.url = url;
      state.qrCode.upi = upi;
      showToast('✅ QR Code saved', 'win');
      fbSaveAdminAction('save_qr_code', { url: url, upi: upi });
    }).catch(e => showToast('❌ ' + e.message, 'lose'));
  }

  function fbClearQrCode() {
    if (!window.firebaseReady || !window.db) return;
    window.db.ref('settings/qrCode').remove().then(() => {
      state.qrCode.url = '';
      state.qrCode.upi = '';
      updateQrPreview();
      showToast('🗑️ QR cleared', 'lose');
    }).catch(e => showToast('❌ ' + e.message, 'lose'));
  }

  function updateQrPreview() {
    const preview = document.getElementById('adminQrPreview');
    if (!preview) return;
    if (state.qrCode.url) {
      preview.innerHTML = '<img src="' + state.qrCode.url + '" alt="QR">';
    } else {
      preview.innerHTML = '<span style="color:#666;font-size:10px;text-align:center;padding:8px;">No QR set</span>';
    }
    if (document.getElementById('adminQrUrl')) document.getElementById('adminQrUrl').value = state.qrCode.url || '';
    if (document.getElementById('adminQrUpi')) document.getElementById('adminQrUpi').value = state.qrCode.upi || '';
  }

  let paymentCountdownInterval = null;
  function resetPaymentCountdown() {
    if (paymentCountdownInterval) clearInterval(paymentCountdownInterval);
    paymentCountdownInterval = null;
    const timer = document.getElementById('paymentCountdown');
    const value = document.getElementById('paymentCountdownValue');
    if (timer) timer.style.display = 'none';
    if (value) value.textContent = '05:00';
    if (timer) timer.style.color = '#a53b69';
  }
  function startPaymentCountdown() {
    resetPaymentCountdown();
    const timer = document.getElementById('paymentCountdown');
    const value = document.getElementById('paymentCountdownValue');
    let remaining = 5 * 60;
    if (!timer || !value) return;
    const update = () => {
      const mins = Math.floor(remaining / 60);
      const secs = remaining % 60;
      value.textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
      if (remaining <= 0) {
        clearInterval(paymentCountdownInterval);
        paymentCountdownInterval = null;
        timer.firstChild.textContent = 'Payment failed: ';
        value.textContent = '00:00';
        timer.style.color = '#c62828';
        return;
      }
      remaining--;
    };
    timer.firstChild.textContent = 'Payment time left: ';
    timer.style.display = 'block';
    update();
    paymentCountdownInterval = setInterval(update, 1000);
  }

  function showRechargeModal() {
    resetPaymentCountdown();
    const modal = document.getElementById('rechargeModal');
    state.selectedPackage = 0;
    document.querySelectorAll('.pkg-btn').forEach(b => b.classList.remove('selected'));
    document.getElementById('selectedAmt').textContent = '—';
    document.getElementById('rechargeErr').classList.remove('show');
    document.getElementById('rechargeOk').classList.remove('show');
    document.getElementById('generatedQrWrap').style.display = 'none';
    document.getElementById('generatedQrHint').style.display = 'none';
    document.getElementById('generatedQr').innerHTML = '';
    document.getElementById('generatedQrImage').style.display = 'none';
    modal.classList.remove('payment-ready');
    document.getElementById('paymentUpiApps').style.display = 'none';
    document.getElementById('paymentScanNote').style.display = 'none';
    document.getElementById('paymentUnlock').style.display = 'none';
    document.getElementById('paymentActions').style.display = 'none';
    modal.classList.add('show');
  }

  async function submitRechargePayment() {
    const errEl = document.getElementById('rechargeErr');
    const okEl = document.getElementById('rechargeOk');
    const btn = document.getElementById('rechargeSubmit');
    const qrWrap = document.getElementById('generatedQrWrap');
    const qrBox = document.getElementById('generatedQr');
    const qrImage = document.getElementById('generatedQrImage');
    const qrHint = document.getElementById('generatedQrHint');
    errEl.classList.remove('show');
    okEl.classList.remove('show');

    if (!state.user) {
      errEl.textContent = '❌ Please login first';
      errEl.classList.add('show');
      return;
    }
    if (!state.selectedPackage || state.selectedPackage <= 0) {
      errEl.textContent = '❌ Please select a package';
      errEl.classList.add('show');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Generating QR...';
    qrWrap.style.display = 'none';
    qrHint.style.display = 'none';
    qrBox.innerHTML = '';
    qrImage.style.display = 'none';

    try {
      const amount = state.selectedPackage;
      const response = await fetch('/api/create-payment?amount=' + encodeURIComponent(amount), { method: 'GET' });
      const raw = await response.text();
      let data;
      try { data = JSON.parse(raw); } catch (_) { data = { message: raw }; }

      if (!response.ok || data.success === false || data.status === 'error') {
        throw new Error((data && (data.message || data.error)) || ('API error ' + response.status));
      }

      const payload = data.data || data.result || data.payment || data;
      const paymentUrl = payload.payment_url || payload.paymentUrl ||
        payload.checkout_url || payload.checkoutUrl || payload.redirect_url ||
        payload.redirectUrl || payload.url ||
        data.payment_url || data.paymentUrl || data.checkout_url || data.url;
      const qrSource = payload.qr_code_url || payload.qrCodeUrl ||
        payload.qr_image_url || payload.qrImageUrl || payload.qr_url ||
        payload.qr_image || payload.qrImage || payload.qr_code ||
        payload.qrCode || payload.upi_link || payload.upiLink ||
        data.qr_code_url || data.qrCodeUrl || data.qr_url || data.qr_code;

      const isImage = typeof qrSource === 'string' &&
        (/^data:image\//i.test(qrSource) || /\.(png|jpe?g|webp)(\?|$)/i.test(qrSource));

      if (isImage) {
        qrImage.src = qrSource;
        qrImage.style.display = 'block';
      } else {
        const qrValue = (typeof qrSource === 'string' && qrSource.trim()) ?
          qrSource.trim() : paymentUrl;
        if (!qrValue || typeof qrValue !== 'string') {
          throw new Error((data && (data.message || data.error || data.status)) ||
            'API response did not include a QR value or payment link.');
        }
        if (typeof QRCode === 'undefined') {
          throw new Error('QR generator could not load. Please refresh and try again.');
        }
        new QRCode(qrBox, {
          text: qrValue,
          width: 520,
          height: 520,
          correctLevel: QRCode.CorrectLevel.M
        });
      }

      qrWrap.style.display = 'flex';
      qrHint.style.display = 'none';
      document.getElementById('rechargeModal').classList.add('payment-ready');
      startPaymentCountdown();
      document.getElementById('paymentUpiApps').style.display = 'block';
      document.getElementById('paymentScanNote').style.display = 'block';
      document.getElementById('paymentUnlock').style.display = 'table';
      document.getElementById('paymentActions').style.display = 'grid';
      okEl.textContent = '✅ ₹' + amount + ' payment QR generated successfully.';
      okEl.classList.add('show');
    } catch (error) {
      errEl.textContent = '❌ ' + error.message;
      errEl.classList.add('show');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Generate Payment QR';
    }
  }

  function convertToDisplay(usdAmount) {
    const rate = CURRENCIES[state.currency].rate;
    return usdAmount * rate;
  }
  function convertFromDisplay(displayAmount) {
    const rate = CURRENCIES[state.currency].rate;
    return displayAmount / rate;
  }
  function formatNum(n) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function updateBalanceUI() {
    const display = convertToDisplay(state.balance);
    balanceDisplay.textContent = formatNum(display);
    currencySymbol.textContent = state.currency;
    fbSaveBalance(state.balance);
    updateWithdrawButtonUI();

    if (state.balance <= 0 && state.user && state.phase !== 'flying') {
      if (!document.getElementById('rechargeModal').classList.contains('show')) {
        setTimeout(() => showRechargeModal(), 600);
      }
    }
  }

  function updateWithdrawButtonUI() {
    const btn = $('withdrawBtn');
    if (!btn) return;
    if (!state.user) {
      btn.classList.remove('cooldown');
      btn.textContent = 'WIDROWAL';
      return;
    }
    const now = Date.now();
    const timeSinceLastWithdrawal = now - state.lastWithdrawalTime;
    const cooldownRemaining = CONFIG.withdrawalCooldown - timeSinceLastWithdrawal;
    if (state.lastWithdrawalTime > 0 && cooldownRemaining > 0) {
      btn.classList.add('cooldown');
      btn.textContent = '⏳ COOLDOWN';
    } else {
      btn.classList.remove('cooldown');
      btn.textContent = 'WIDROWAL';
    }
  }

  function generateCrashPoint() {
    if (state.forcedCrashPoint > 0) {
      const val = state.forcedCrashPoint;
      state.forcedCrashPoint = 0;
      fbSaveAdminAction('forced_crash_used', { value: val });
      return val;
    }

    // Transparent demo distribution: independent of whether anyone has bet.
    // Most demo rounds finish between 1x and 5x; higher examples are rare.
    const r = Math.random();
    let raw;
    if (r < 0.90)      raw = 1.00 + Math.random() * 4.00;
    else if (r < 0.95) raw = 9.50 + Math.random() * 1.00;
    else if (r < 0.985) raw = 19.50 + Math.random() * 1.00;
    else               raw = 39.50 + Math.random() * 1.00;
    return Math.max(1.00, Math.floor(raw * 100) / 100);
  }

  function showToast(msg, type) {
    toast.textContent = msg;
    toast.className = 'toast show ' + (type || '');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toast.className = 'toast ' + (type || ''); }, 1800);
  }
  function addHistory(value) {
    state.history.unshift(value);
    if (state.history.length > CONFIG.historySize) state.history.pop();
    renderHistory();
  }
  function renderHistory() {
    historyBar.innerHTML = '';
    state.history.forEach(v => {
      const span = document.createElement('span');
      let cls = 'h-item ';
      if (v < 2) cls += 'low';
      else if (v < 10) cls += 'mid';
      else cls += 'high';
      span.className = cls;
      span.textContent = v.toFixed(2) + 'x';
      historyBar.appendChild(span);
    });
    const dots = document.createElement('span');
    dots.className = 'h-item dots';
    dots.textContent = '•••';
    historyBar.appendChild(dots);
  }

  function setPanelMode(panelId, mode, label, sub) {
    const p = panels[panelId];
    const s = state.panels[panelId];
    s.btnMode = mode;
    p.btn.className = 'main-action ' + mode;
    p.btn.querySelector('div').textContent = label;
    p.sub.textContent = sub || '';
    p.btn.disabled = (mode === 'waiting');
  }
  function updatePanelUI(panelId) {
    const p = panels[panelId];
    const s = state.panels[panelId];
    p.root.classList.remove('active', 'cashed');
    if (s.cashedOut) p.root.classList.add('cashed');
    else if (s.active) p.root.classList.add('active');
    const betAmt = parseFloat(p.input.value) || 0;

    if (!state.user) {
      if (state.phase === 'flying') {
        setPanelMode(panelId, 'waiting', 'Waiting', '');
      } else {
        setPanelMode(panelId, 'bet', 'Bet', formatNum(betAmt) + ' ' + state.currency);
      }
      return;
    }

    if (state.phase === 'idle' || state.phase === 'crashed') {
      if (s.active) setPanelMode(panelId, 'waiting', 'Bet Placed', '');
      else setPanelMode(panelId, 'bet', 'Bet', formatNum(betAmt) + ' ' + state.currency);
    } else if (state.phase === 'countdown') {
      if (s.active) setPanelMode(panelId, 'waiting', 'Bet Placed', 'Cancel');
      else setPanelMode(panelId, 'bet', 'Bet', formatNum(betAmt) + ' ' + state.currency);
    } else if (state.phase === 'flying') {
      if (s.active && !s.cashedOut) {
        const pot = s.bet * state.multiplier;
        setPanelMode(panelId, 'cashout', 'Cash Out', formatNum(convertToDisplay(pot)) + ' ' + state.currency);
      } else if (s.cashedOut) {
        setPanelMode(panelId, 'waiting', 'Cashed', '');
      } else {
        setPanelMode(panelId, 'waiting', 'Waiting', '');
      }
    }
  }
  function refreshAllPanelUI() { updatePanelUI(1); updatePanelUI(2); }

  let flyStartTime = 0;
  let rafId = null;
  let countdownTimer = null;
  let tickCounter = 0;
  const trail = [];
  const cashes = [];

  function spawnCash() {
    cashes.length = 0;
    for (let i = 0; i < 12; i++) {
      cashes.push({
        x: Math.random() * canvasW, y: -40 - Math.random() * 250,
        vy: 1.2 + Math.random() * 2.0, w: 26 + Math.random() * 10,
        h: 14 + Math.random() * 6, rot: (Math.random() - 0.5) * 1.2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        swing: Math.random() * Math.PI * 2, swingSpeed: 0.02 + Math.random() * 0.03,
        life: 1
      });
    }
    SFX.coin();
  }

  function updateAndDrawCash() {
    for (let i = cashes.length - 1; i >= 0; i--) {
      const c = cashes[i];
      c.y += c.vy; c.rot += c.rotSpeed; c.swing += c.swingSpeed;
      c.x += Math.sin(c.swing) * 0.6; c.life -= 0.008;
      if (c.y > canvasH + 40 || c.life <= 0) { cashes.splice(i, 1); continue; }
      ctx.save();
      ctx.translate(c.x, c.y); ctx.rotate(c.rot);
      ctx.globalAlpha = Math.max(0, c.life);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(-c.w/2, -c.h/2, c.w, c.h);
      ctx.strokeStyle = '#0a5c2a'; ctx.lineWidth = 1.2;
      ctx.strokeRect(-c.w/2, -c.h/2, c.w, c.h);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(-c.w/2 + 3, -c.h/2 + 2.5, c.w - 6, c.h - 5);
      ctx.beginPath(); ctx.arc(0, 0, c.h * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = '#0a5c2a'; ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold ' + (c.h * 0.6) + 'px Arial';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('₹', 0, 0.5);
      ctx.restore();
    }
  }

  function startCountdown() {
    state.phase = 'countdown';
    document.getElementById('gameArea').setAttribute('data-phase', 'countdown');
    state.countdown = CONFIG.countdownSeconds;
    state.multiplier = 1.00;
    state.crashPoint = generateCrashPoint();

    multiplierEl.classList.remove('crashed');
    multiplierEl.textContent = '1.00x';
    statusText.textContent = '';
    countdownOverlay.classList.remove('hidden');
    countdownNum.textContent = state.countdown;

    [1, 2].forEach(id => { state.panels[id].cashedOut = false; });
    refreshAllPanelUI();
    if (state.isAdmin) updateAdminInfo();

    clearInterval(countdownTimer);
    countdownTimer = setInterval(() => {
      state.countdown--;
      if (state.countdown <= 0) {
        clearInterval(countdownTimer);
        countdownOverlay.classList.add('hidden');
        startFlying();
        return;
      }
      countdownNum.textContent = state.countdown;
      countdownNum.style.animation = 'none';
      void countdownNum.offsetWidth;
      countdownNum.style.animation = 'countPop 0.6s ease';
      SFX.count();
    }, 1000);
    SFX.count();
  }

  function startFlying() {
    state.phase = 'flying';
    document.getElementById('gameArea').setAttribute('data-phase', 'flying');
    state.multiplier = 1.00;
    flyStartTime = performance.now();
    tickCounter = 0;
    statusText.textContent = 'Flying';
    trail.length = 0;
    spawnCash();
    refreshAllPanelUI();
    if (state.isAdmin) updateAdminInfo();
    cancelAnimationFrame(rafId);
    gameLoop();
  }

  function gameLoop() {
    if (state.phase !== 'flying') return;
    const elapsed = (performance.now() - flyStartTime) / 1000;
    state.multiplier = Math.pow(1.045, elapsed * 2.0); // Faster flight; crash point remains independently generated for each round.
    state.multiplier = Math.round(state.multiplier * 100) / 100;

    [1, 2].forEach(id => {
      const s = state.panels[id];
      if (s.active && !s.cashedOut) updatePanelUI(id);
    });

    if (state.isAdmin) updateAdminInfo();

    if (tickCounter % 10 === 0 && state.currentBetListTab === 'all') renderBetList();
    tickCounter++;

    if (state.multiplier >= state.crashPoint) {
      state.multiplier = state.crashPoint;
      multiplierEl.textContent = state.multiplier.toFixed(2) + 'x';
      crash();
      return;
    }
    multiplierEl.textContent = state.multiplier.toFixed(2) + 'x';
    if (tickCounter % 18 === 0) SFX.tick();
    drawScene(elapsed);
    rafId = requestAnimationFrame(gameLoop);
  }

  function crash() {
    state.phase = 'crashed';
    document.getElementById('gameArea').setAttribute('data-phase', 'crashed');
    multiplierEl.classList.add('crashed');
    statusText.textContent = 'FLEW AWAY!';
    SFX.crash();

    gameArea.classList.add('shake');
    setTimeout(() => gameArea.classList.remove('shake'), 400);

    let anyLost = false;
    [1, 2].forEach(id => {
      const s = state.panels[id];
      if (s.active && !s.cashedOut) anyLost = true;
      // A bet belongs to this round only. Reset every panel so the next
      // round requires a fresh manual bet from the player.
      s.active = false;
      s.bet = 0;
      s.cashedOut = false;
    });
    if (anyLost) showToast('💥 Flew away at ' + state.multiplier.toFixed(2) + 'x', 'lose');

    fbSaveRound(state.multiplier);
    addHistory(state.multiplier);

    handleCrashBetList();

    drawScene((performance.now() - flyStartTime) / 1000);
    refreshAllPanelUI();
    if (state.isAdmin) updateAdminInfo();

    setTimeout(() => {
      if (state.phase !== 'crashed') return;
      state.phase = 'idle';
      multiplierEl.classList.remove('crashed');
      multiplierEl.textContent = '1.00x';
      statusText.textContent = '';
      refreshAllPanelUI();
      clearActiveBets();
      startCountdown();
    }, 3000);
  }

  function placeBet(panelId) {
    initAudio();

    if (!state.user) {
      openAuthModal('register');
      return;
    }

    const s = state.panels[panelId];
    const p = panels[panelId];
    const inputVal = parseFloat(p.input.value);
    if (isNaN(inputVal) || inputVal < CONFIG.minBet) { showToast('Minimum bet is ' + CONFIG.minBet, 'lose'); return; }
    if (inputVal > CONFIG.maxBet) { showToast('Maximum bet is ' + CONFIG.maxBet, 'lose'); return; }
    const betInUSD = convertFromDisplay(inputVal);
    if (betInUSD > state.balance) {
      showToast('Insufficient balance — Recharge karein', 'lose');
      setTimeout(() => showRechargeModal(), 600);
      return;
    }
    state.balance -= betInUSD;
    updateBalanceUI();
    s.active = true;
    s.bet = betInUSD;
    s.cashedOut = false;
    SFX.bet();
    updatePanelUI(panelId);

    addActiveBet(panelId, betInUSD);

    if (state.phase === 'countdown') {
      state.crashPoint = generateCrashPoint();
    }
    fbSaveBet(panelId, betInUSD, state.balance);
  }

  function cancelBet(panelId) {
    const s = state.panels[panelId];
    if (!s.active || s.cashedOut) return;
    state.balance += s.bet;
    updateBalanceUI();
    s.active = false;
    s.bet = 0;
    if (state.user) {
      const uid = state.user.uid;
      for (let i = state.activeBets.length - 1; i >= 0; i--) {
        if (state.activeBets[i].userId === uid && state.activeBets[i].status === 'active') {
          state.activeBets.splice(i, 1);
          break;
        }
      }
      renderBetList();
    }
    updatePanelUI(panelId);
  }

  function doCashout(panelId) {
    const s = state.panels[panelId];
    if (!s.active || s.cashedOut) return;
    if (state.phase !== 'flying') return;
    const win = s.bet * state.multiplier;
    state.balance += win;
    s.cashedOut = true;
    updateBalanceUI();
    SFX.cashout();
    showToast('💵 Cashed out ' + formatNum(convertToDisplay(win)) + ' ' + state.currency + ' @ ' + state.multiplier.toFixed(2) + 'x', 'win');
    updatePanelUI(panelId);
    markBetCashed(s.bet);
    fbSaveCashout(panelId, s.bet, state.multiplier, win);
  }

  function drawScene(elapsed) {
    ctx.clearRect(0, 0, canvasW, canvasH);
    const crashed = state.phase === 'crashed';

    const startX = 20, startY = canvasH - 15;
    const endX = canvasW - 15, endY = 15;
    const t = Math.min(1, elapsed / 12);
    const pathX = tt => startX + (endX - startX) * tt;
    const pathY = tt => startY - (startY - endY) * tt;
    const curveX = pathX(t);
    const curveY = pathY(t);

    const grad = ctx.createLinearGradient(0, 0, 0, startY);
    if (crashed) {
      grad.addColorStop(0, 'rgba(255, 0, 60, 0.55)');
      grad.addColorStop(0.5, 'rgba(200, 0, 40, 0.35)');
      grad.addColorStop(1, 'rgba(120, 0, 20, 0.15)');
    } else {
      grad.addColorStop(0, 'rgba(255, 0, 60, 0.45)');
      grad.addColorStop(0.5, 'rgba(200, 0, 40, 0.28)');
      grad.addColorStop(1, 'rgba(120, 0, 20, 0.10)');
    }
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    for (let i = 0; i <= t * 100; i++) ctx.lineTo(pathX(i / 100), pathY(i / 100));
    ctx.lineTo(curveX, startY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    for (let i = 0; i <= t * 100; i++) ctx.lineTo(pathX(i / 100), pathY(i / 100));
    ctx.strokeStyle = crashed ? '#ff0033' : '#ff1a4a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = '#ff0033';
    ctx.shadowBlur = 22;
    ctx.stroke();
    ctx.shadowBlur = 0;

    if (state.phase === 'flying') {
      trail.push({ x: curveX, y: curveY, life: 1 });
      if (trail.length > 30) trail.shift();
      trail.forEach(p => p.life -= 0.04);
      while (trail.length && trail[0].life <= 0) trail.shift();
      trail.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2 + p.life * 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 0, 60, ' + (p.life * 0.55) + ')';
        ctx.fill();
      });

      drawPlane(curveX, curveY, t);
    }

    if (state.phase === 'flying') updateAndDrawCash();
  }

  function drawPlane(x, y, t) {
    const startX = 20, startY = canvasH - 15;
    const endX = canvasW - 15, endY = 15;
    const t2 = Math.min(1, t + 0.02);
    const pathX = tt => startX + (endX - startX) * tt;
    const pathY = tt => startY - (startY - endY) * tt;
    const dx = pathX(t2) - pathX(t);
    const dy = pathY(t2) - pathY(t);
    let angle = Math.atan2(dy, dx);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(-1, 1);

    ctx.shadowColor = '#ff0033';
    ctx.shadowBlur = 26;

    ctx.fillStyle = '#ff0033';
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.lineTo(-16, -7);
    ctx.lineTo(10, -8);
    ctx.lineTo(22, -4);
    ctx.lineTo(28, 0);
    ctx.lineTo(22, 4);
    ctx.lineTo(10, 8);
    ctx.lineTo(-16, 7);
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2a0008';
    ctx.beginPath();
    ctx.ellipse(-6, -1, 6, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff0033';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(-20, -24);
    ctx.lineTo(-10, -24);
    ctx.lineTo(10, -5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#c40024';
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.lineTo(-20, 22);
    ctx.lineTo(-10, 22);
    ctx.lineTo(10, 5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ff0033';
    ctx.beginPath();
    ctx.moveTo(16, -3);
    ctx.lineTo(26, -16);
    ctx.lineTo(28, -10);
    ctx.lineTo(24, 0);
    ctx.closePath();
    ctx.fill();

    const propAngle = (performance.now() / 25) % (Math.PI * 2);
    ctx.save();
    ctx.translate(-26, 0);
    ctx.rotate(propAngle);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillRect(-1.5, -13, 3, 26);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(-26, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#ff0033';
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  function bindPanel(panelId) {
    const p = panels[panelId];
    const s = state.panels[panelId];

    p.root.querySelectorAll('button[data-adj]').forEach(btn => {
      btn.addEventListener('click', () => {
        initAudio();
        if (!state.user) { openAuthModal('register'); return; }
        let v = parseFloat(p.input.value) || 0;
        v += parseFloat(btn.dataset.adj);
        v = Math.max(CONFIG.minBet, Math.min(CONFIG.maxBet, v));
        p.input.value = v.toFixed(2);
        updatePanelUI(panelId);
      });
    });

    p.root.querySelectorAll('button[data-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        initAudio();
        if (!state.user) { openAuthModal('register'); return; }
        p.input.value = parseFloat(btn.dataset.set).toFixed(2);
        updatePanelUI(panelId);
      });
    });

    p.input.addEventListener('input', () => {
      let v = parseFloat(p.input.value);
      if (isNaN(v)) v = CONFIG.minBet;
      if (v > CONFIG.maxBet) { v = CONFIG.maxBet; p.input.value = v; }
      updatePanelUI(panelId);
    });

    p.btn.addEventListener('click', () => {
      initAudio();
      const mode = s.btnMode;
      if (mode === 'bet') placeBet(panelId);
      else if (mode === 'cashout') {
        if (state.phase === 'countdown') cancelBet(panelId);
        else doCashout(panelId);
      }
    });

    p.root.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        p.root.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  }
  bindPanel(1);
  bindPanel(2);

  document.querySelectorAll('.bets-tabs .btab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.bets-tabs .btab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      initAudio();
      state.currentBetListTab = tab.dataset.tab;
      renderBetList();
    });
  });

  currencySelect.addEventListener('change', () => {
    state.currency = 'INR';
    currencySelect.value = 'INR';
    updateBalanceUI();
    refreshAllPanelUI();
    renderBetList();
    showToast('Currency: ' + state.currency, 'win');
  });

  function openAuthModal(view) {
    authModal.classList.add('show');
    renderAuthView(view || 'register');
  }
  function closeAuthModal() {
    authModal.classList.remove('show');
  }

  // ===== GOOGLE AUTH HANDLER =====
  function doGoogleAuth() {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    const btn = document.getElementById('googleAuthBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Connecting...'; }

    window.auth.signInWithPopup(provider)
      .then((result) => {
        const user = result.user;
        const isNewUser = result.additionalUserInfo && result.additionalUserInfo.isNewUser;

        // Save profile info
        fbSaveUserProfile(user.uid, user.displayName || 'User', user.email);

        // If new user, give signup bonus
        if (isNewUser) {
          const bonusINR = CONFIG.signupBonus;
          const bonusUSD = bonusINR / CURRENCIES.INR.rate;
          window.db.ref('users/' + user.uid + '/balance').set({
            amount: bonusUSD,
            currency: 'INR',
            bonus: { amount: bonusINR, currency: 'INR', type: 'google_signup' },
            timestamp: Date.now()
          });
          state.balance = bonusUSD;
          state.currency = 'INR';
          currencySelect.value = 'INR';
          updateBalanceUI();
          showToast('🎁 ₹50 Google Signup bonus credited!', 'win');
        } else {
          // Load existing balance
          fbLoadUserData(user.uid);
          showToast('✅ Welcome back, ' + (user.displayName || 'User') + '!', 'win');
        }

        closeAuthModal();
      })
      .catch((err) => {
        if (btn) { btn.disabled = false; btn.innerHTML = googleBtnHTML(); }
        console.log('Google auth error:', err);
        if (err.code === 'auth/popup-closed-by-user') return;
        if (err.code === 'auth/cancelled-popup-request') return;
        let msg = err.message;
        if (err.code === 'auth/popup-blocked') msg = 'Popup blocked. Allow popups and try again.';
        if (err.code === 'auth/account-exists-with-different-credential') msg = 'Account exists with different method';
        showAuthError(msg);
      });
  }

  function googleBtnHTML() {
    return '<svg viewBox="0 0 48 48" width="18" height="18"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Continue with Google';
  }

  function renderAuthView(view) {
    if (view === 'choice') {
      authModalBox.innerHTML = `
        <h2>Welcome to Aviator</h2>
        <div class="modal-sub">Login or create an account</div>
        <button class="modal-btn google" id="googleAuthBtn">${googleBtnHTML()}</button>
        <div class="divider">or</div>
        <button class="modal-btn primary" id="goLogin">Login with Email</button>
        <button class="modal-btn warn" id="goRegister">Register with Email</button>
        <button class="modal-btn ghost" id="closeAuth">Cancel</button>
      `;
      $('googleAuthBtn').onclick = doGoogleAuth;
      $('goLogin').onclick = () => renderAuthView('login');
      $('goRegister').onclick = () => renderAuthView('register');
      $('closeAuth').onclick = closeAuthModal;
    } else if (view === 'login') {
      authModalBox.innerHTML = `
        <div class="aviator-auth-register">
          <button class="auth-close" id="closeAuth" aria-label="Close">×</button>
          <div class="auth-brand">
            <div class="auth-brand-mark auth-brand-image" aria-hidden="true"><img src="data:image/png;base64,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" alt="Aviator logo"></div>
            <div class="auth-brand-name">Aviator</div>
            <div class="auth-brand-sub">GAME</div>
          </div>
          <h2>Welcome Back</h2>
          <div class="auth-error" id="authErr"></div>
          <button class="modal-btn google" id="googleAuthBtn">${googleBtnHTML()}</button>
          <div class="divider">OR</div>
          <div class="auth-field">
            <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
            <input type="email" id="loginEmail" placeholder="Email Address" autocomplete="email">
          </div>
          <div class="auth-field">
            <svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            <input type="password" id="loginPassword" placeholder="Password" autocomplete="current-password">
          </div>
          <div style="text-align:right;margin:2px 0 12px">
            <a class="modal-link" id="goForget">Forgot Password?</a>
          </div>
          <button class="modal-btn primary" id="loginBtn">Login</button>
          <div class="auth-login-prompt">Don't have an account? <a class="modal-link" id="goRegisterFromLogin">Sign Up</a></div>
        </div>
      `;
      $('googleAuthBtn').onclick = doGoogleAuth;
      $('goForget').onclick = () => renderAuthView('forgot');
      $('goRegisterFromLogin').onclick = () => renderAuthView('register');
      $('closeAuth').onclick = closeAuthModal;
      $('loginBtn').onclick = doLogin;
    } else if (view === 'register') {
      authModalBox.innerHTML = `
        <div class="aviator-auth-register">
          <button class="auth-close" id="closeAuth" aria-label="Close">×</button>
          <div class="auth-brand">
            <div class="auth-brand-mark auth-brand-image" aria-hidden="true"><img src="data:image/png;base64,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" alt="Aviator logo"></div>
            <div class="auth-brand-name">Aviator</div>
            <div class="auth-brand-sub">GAME</div>
          </div>
          <h2>Create Account</h2>
          <div class="auth-error" id="authErr"></div>
          <button class="modal-btn google" id="googleAuthBtn">${googleBtnHTML()}</button>
          <div class="divider">OR</div>
          <div class="auth-field">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4.2 3.2-6.5 8-6.5s7.5 2.3 8 6.5"/></svg>
            <input type="text" id="regName" placeholder="Full Name" autocomplete="name">
          </div>
          <div class="auth-field">
            <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
            <input type="email" id="regEmail" placeholder="Email Address" autocomplete="email">
          </div>
          <div class="auth-field">
            <svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            <input type="password" id="regPassword" placeholder="New Password" autocomplete="new-password">
          </div>
          <div class="auth-field">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>
            <input type="password" id="regConfirm" placeholder="Confirm Password" autocomplete="new-password">
          </div>
          <button class="modal-btn primary" id="registerBtn">Sign Up</button>
          <div class="auth-login-prompt">Already have an account? <a class="modal-link" id="goLoginFromReg">Login</a></div>
        </div>
      `;
      $('googleAuthBtn').onclick = doGoogleAuth;
      $('goLoginFromReg').onclick = () => renderAuthView('login');
      $('closeAuth').onclick = closeAuthModal;
      $('registerBtn').onclick = doRegister;
    } else if (view === 'forgot') {
      authModalBox.innerHTML = `
        <h2>🔑 Reset Password</h2>
        <div class="modal-sub">Enter your email to receive reset link</div>
        <div class="auth-error" id="authErr"></div>
        <div class="auth-success" id="authOk"></div>
        <label>Email</label>
        <input type="email" id="forgotEmail" placeholder="you@example.com">
        <button class="modal-btn primary" id="forgotBtn">Send Reset Email</button>
        <a class="modal-link" id="backToLogin">Back to Login</a>
        <button class="modal-btn ghost" id="closeAuth">Cancel</button>
      `;
      $('backToLogin').onclick = () => renderAuthView('login');
      $('closeAuth').onclick = closeAuthModal;
      $('forgotBtn').onclick = doForgot;
    }
  }

  function showAuthError(msg) {
    const el = $('authErr');
    if (el) { el.textContent = '❌ ' + msg; el.classList.add('show'); }
  }
  function showAuthSuccess(msg) {
    const el = $('authOk');
    if (el) { el.textContent = '✅ ' + msg; el.classList.add('show'); }
  }

  function doLogin() {
    const email = $('loginEmail').value.trim();
    const password = $('loginPassword').value;
    if (!email || !password) { showAuthError('Please fill all fields'); return; }
    const btn = $('loginBtn');
    btn.disabled = true; btn.textContent = 'Logging in...';

    window.auth.signInWithEmailAndPassword(email, password)
      .then((cred) => {
        closeAuthModal();
        showToast('✅ Welcome back!', 'win');
      })
      .catch((err) => {
        btn.disabled = false; btn.textContent = 'Login';
        let msg = err.message;
        if (err.code === 'auth/user-not-found') msg = 'No account found';
        else if (err.code === 'auth/wrong-password') msg = 'Incorrect password';
        else if (err.code === 'auth/invalid-email') msg = 'Invalid email';
        else if (err.code === 'auth/invalid-credential') msg = 'Invalid email or password';
        showAuthError(msg);
      });
  }

  function doRegister() {
    const name = $('regName').value.trim();
    const email = $('regEmail').value.trim();
    const password = $('regPassword').value;
    const confirm = $('regConfirm').value;

    if (!name || !email || !password || !confirm) { showAuthError('Please fill all fields'); return; }
    if (password.length < 6) { showAuthError('Password must be at least 6 characters'); return; }
    if (password !== confirm) { showAuthError('Passwords do not match'); return; }

    const btn = $('registerBtn');
    btn.disabled = true; btn.textContent = 'Creating...';

    window.auth.createUserWithEmailAndPassword(email, password)
      .then((cred) => {
        return cred.user.updateProfile({ displayName: name }).then(() => {
          fbSaveUserProfile(cred.user.uid, name, email);
          state.profile = { avatar: '👨', avatarType: 'emoji', gender: 'male', customImage: null };
          fbSaveProfile(cred.user.uid, state.profile);
          const bonusINR = CONFIG.signupBonus;
          const bonusUSD = bonusINR / CURRENCIES.INR.rate;
          window.db.ref('users/' + cred.user.uid + '/balance').set({
            amount: bonusUSD, currency: 'INR',
            bonus: { amount: bonusINR, currency: 'INR', type: 'signup' },
            timestamp: Date.now()
          });
          state.currency = 'INR';
          currencySelect.value = 'INR';
          state.balance = bonusUSD;
          closeAuthModal();
          updateBalanceUI();
          refreshAllPanelUI();
          showToast('🎁 ₹50 Signup bonus credited!', 'win');
        });
      })
      .catch((err) => {
        btn.disabled = false; btn.textContent = 'Register & Get ₹50';
        let msg = err.message;
        if (err.code === 'auth/email-already-in-use') msg = 'Email already registered';
        else if (err.code === 'auth/invalid-email') msg = 'Invalid email';
        else if (err.code === 'auth/weak-password') msg = 'Password too weak';
        showAuthError(msg);
      });
  }

  function doForgot() {
    const email = $('forgotEmail').value.trim();
    if (!email) { showAuthError('Please enter your email'); return; }
    const btn = $('forgotBtn');
    btn.disabled = true; btn.textContent = 'Sending...';

    window.auth.sendPasswordResetEmail(email)
      .then(() => {
        btn.disabled = false; btn.textContent = 'Send Reset Email';
        showAuthSuccess('Reset link sent to ' + email);
        showToast('📧 Reset email sent', 'win');
      })
      .catch((err) => {
        btn.disabled = false; btn.textContent = 'Send Reset Email';
        let msg = err.message;
        if (err.code === 'auth/user-not-found') msg = 'No account found';
        else if (err.code === 'auth/invalid-email') msg = 'Invalid email';
        showAuthError(msg);
      });
  }

  window.auth.onAuthStateChanged((user) => {
    if (user) {
      state.user = user;
      if (window.db) {
        const presenceRef = window.db.ref('presence/' + user.uid);
        window.db.ref('.info/connected').on('value', (connectedSnap) => {
          if (connectedSnap.val() === true) {
            presenceRef.onDisconnect().remove();
            presenceRef.set({ online: true, lastSeen: firebase.database.ServerValue.TIMESTAMP, name: user.displayName || (user.email ? user.email.split('@')[0] : 'Player'), avatar: state.profile.avatar || '👤', avatarType: state.profile.avatarType || 'emoji', customImage: state.profile.customImage || null });
          }
        });
      }
      $('menuLogout').style.display = 'flex';
      // Show the Admin Panel entry only for the configured admin account.
      // The remembered marker keeps the entry available on this browser after logout,
      // so the admin can open the admin-login screen again without the hidden logo shortcut.
      const isConfiguredAdmin = (user.email || '').trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
      state.isAdmin = isConfiguredAdmin;
      $('menuAdmin').style.display = isConfiguredAdmin ? 'flex' : 'none';
      updateHeaderAccountButton();
      fbLoadProfile(user.uid);
      fbLoadUserData(user.uid);
      console.log('✅ Logged in:', user.email);
    } else {
      if (window.db && window.auth.currentUser) {
        window.db.ref('presence/' + window.auth.currentUser.uid).remove();
      }
      state.user = null;
      state.isAdmin = false;
      // Keep the admin entry visible on the admin's browser after logout.
      // It opens the credential login only; it does not grant admin access.
      const rememberedAdmin = localStorage.getItem('aviator_admin_entry_email') === ADMIN_EMAIL.toLowerCase();
      $('menuAdmin').style.display = rememberedAdmin ? 'flex' : 'none';
      $('menuLogout').style.display = 'none';
      updateHeaderAccountButton();
      state.balance = CONFIG.startingBalance;
      state.lastWithdrawalTime = 0;
      state.withdrawalCooldownEnd = 0;
      updateBalanceUI();
      updateWithdrawButtonUI();
      console.log('👤 Guest mode');
    }
    refreshAllPanelUI();
    renderBetList();
  });

  const menuBtn = $('menuBtn');
  const menuDropdown = $('menuDropdown');

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    initAudio();
    menuDropdown.classList.toggle('show');
  });

  document.addEventListener('click', (e) => {
    if (!menuDropdown.contains(e.target) && e.target !== menuBtn) {
      menuDropdown.classList.remove('show');
    }
  });

  $('headerSignupBtn').addEventListener('click', () => {
    if (state.user) openProfileModal();
    else openAuthModal('register');
  });

  $('menuLogout').addEventListener('click', () => {
    menuDropdown.classList.remove('show');
    if (confirm('Logout from ' + (state.user ? state.user.email : '') + '?')) {
      if (state.user && window.db) {
        window.db.ref('presence/' + state.user.uid).remove();
      }
      window.auth.signOut().then(() => {
        showToast('🚪 Logged out', 'lose');
      });
    }
  });

  // ===== WITHDRAWAL SYSTEM =====

  function getCooldownRemaining() {
    const now = Date.now();
    const timeSinceLastWithdrawal = now - state.lastWithdrawalTime;
    const remaining = CONFIG.withdrawalCooldown - timeSinceLastWithdrawal;
    return remaining > 0 ? remaining : 0;
  }

  function formatCooldown(ms) {
    const hoursLeft = Math.floor(ms / (1000 * 60 * 60));
    const minsLeft = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const secsLeft = Math.floor((ms % (1000 * 60)) / 1000);
    return hoursLeft + 'h ' + minsLeft + 'm ' + secsLeft + 's';
  }

  function updateWithdrawalModalUI() {
    const modal = $('withdrawModal');
    const box = modal.querySelector('.modal-box');

    const oldCooldown = box.querySelector('.wd-cooldown-info');
    if (oldCooldown) oldCooldown.remove();

    const cooldownRemaining = getCooldownRemaining();
    const balanceINR = convertToDisplay(state.balance);

    const infoDiv = document.createElement('div');
    infoDiv.className = 'wd-cooldown-info';
    infoDiv.style.cssText = 'background:#0d1117;border:1px solid #2a2f36;border-radius:8px;padding:10px 12px;margin-bottom:14px;font-size:12px;line-height:1.6;';

    if (state.lastWithdrawalTime > 0 && cooldownRemaining > 0) {
      infoDiv.innerHTML =
        '<div style="color:#f59e0b;font-weight:800;margin-bottom:4px;">⏳ Withdrawal Cooldown Active</div>' +
        '<div style="color:#8b949e;">Next withdrawal in: <strong style="color:#f59e0b;">' +
        formatCooldown(cooldownRemaining) + '</strong></div>' +
        '<div style="color:#8b949e;margin-top:4px;">Available balance: <strong style="color:#4ade80;">₹' + formatNum(balanceINR) + '</strong></div>';
    } else {
      infoDiv.innerHTML =
        '<div style="color:#4ade80;font-weight:800;margin-bottom:4px;">✅ Withdrawal Available</div>' +
        '<div style="color:#8b949e;">Minimum: <strong style="color:#f59e0b;">₹' + CONFIG.minWithdrawal + '</strong></div>' +
        '<div style="color:#8b949e;">Available balance: <strong style="color:#4ade80;">₹' + formatNum(balanceINR) + '</strong></div>' +
        '<div style="color:#8b949e;">Limit: <strong>1 withdrawal per 24 hours</strong></div>';
    }

    const errorEl = $('wdError');
    errorEl.parentNode.insertBefore(infoDiv, errorEl.nextSibling);

    const amountInput = $('wdAmount');
    amountInput.placeholder = CONFIG.minWithdrawal + ' (minimum)';
    amountInput.min = CONFIG.minWithdrawal;

    const submitBtn = $('wdSubmit');
    if (state.lastWithdrawalTime > 0 && cooldownRemaining > 0) {
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Cooldown Active';
    } else {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Request';
    }
  }

  function openWithdrawalModal() {
    initAudio();
    if (!state.user) {
      showToast('🔒 Login to withdraw', 'lose');
      openAuthModal('register');
      return;
    }

    const cooldownRemaining = getCooldownRemaining();
    if (state.lastWithdrawalTime > 0 && cooldownRemaining > 0) {
      showToast('⏳ Next withdrawal in ' + formatCooldown(cooldownRemaining), 'lose');
      return;
    }

    const balanceINR = convertToDisplay(state.balance);
    if (balanceINR < CONFIG.minWithdrawal) {
      showToast('❌ Minimum ₹' + CONFIG.minWithdrawal + ' required to withdraw', 'lose');
      return;
    }

    const modal = $('withdrawModal');
    modal.classList.add('show');
    $('wdError').classList.remove('show');
    $('wdOk').classList.remove('show');
    $('wdAmount').value = '';
    $('wdAccount').value = '';
    $('wdIfsc').value = '';
    $('wdName').value = '';

    updateWithdrawalModalUI();
  }

  $('closeReferBtn').addEventListener('click', () => $('referModal').classList.remove('show'));
  $('copyReferralBtn').addEventListener('click', async () => {
    const value = $('referralLinkField').value;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else { $('referralLinkField').select(); document.execCommand('copy'); }
      showToast('Referral link copied!', 'win');
    } catch (_) { $('referralLinkField').select(); showToast('Select and copy your referral link', ''); }
  });
  $('shareReferralBtn').addEventListener('click', async () => {
    const url = $('referralLinkField').value;
    if (navigator.share) { try { await navigator.share({title:'Join Aviator', text:'Join using my referral link', url}); } catch (_) {} }
    else { $('referralLinkField').select(); showToast('Copy the referral link to share', ''); }
  });
  $('referModal').addEventListener('click', e => { if (e.target === $('referModal')) $('referModal').classList.remove('show'); });

  $('wdCancel').addEventListener('click', () => {
    $('withdrawModal').classList.remove('show');
  });

  $('wdSubmit').addEventListener('click', () => {
    const amount = parseFloat($('wdAmount').value);
    const method = $('wdMethod').value;
    const account = $('wdAccount').value.trim();
    const ifsc = $('wdIfsc').value.trim();
    const name = $('wdName').value.trim();

    $('wdError').classList.remove('show');
    $('wdOk').classList.remove('show');

    const cooldownRemaining = getCooldownRemaining();
    if (state.lastWithdrawalTime > 0 && cooldownRemaining > 0) {
      $('wdError').textContent = '⏳ Cooldown active. Next withdrawal in ' + formatCooldown(cooldownRemaining);
      $('wdError').classList.add('show');
      return;
    }

    if (isNaN(amount) || amount < CONFIG.minWithdrawal) {
      $('wdError').textContent = '❌ Minimum withdrawal is ₹' + CONFIG.minWithdrawal;
      $('wdError').classList.add('show');
      return;
    }

    const amountUSD = amount / CURRENCIES.INR.rate;
    if (amountUSD > state.balance) {
      $('wdError').textContent = '❌ Insufficient balance';
      $('wdError').classList.add('show');
      return;
    }

    if (!account || !name) {
      $('wdError').textContent = '❌ Fill all fields';
      $('wdError').classList.add('show');
      return;
    }

    const submitBtn = $('wdSubmit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    if (window.firebaseReady && window.db) {
      window.db.ref('withdrawals').push({
        userId: state.user.uid,
        userEmail: state.user.email,
        userName: state.user.displayName || 'User',
        amount: amount,
        amountUSD: amountUSD,
        method: method,
        account: account,
        ifsc: ifsc,
        holderName: name,
        status: 'pending',
        timestamp: Date.now(),
        requestedAt: new Date().toLocaleString('en-IN')
      }).then((requestRef) => {
        // Funds remain in the user's balance until an admin approves the request.
        // The request is pending and visible to admins only after this form submission.
        const requestId = requestRef.key;
        const userRequestRef = window.db.ref('withdrawals/' + requestId);
        let approvalNoticeShown = false;
        userRequestRef.on('value', (snap) => {
          const request = snap.val();
          if (!request || approvalNoticeShown) return;
          if (request.status === 'approved') {
            approvalNoticeShown = true;
            showToast('✅ Your withdrawal of ₹' + amount + ' was approved successfully.', 'win');
            $('wdOk').textContent = '✅ Withdrawal request successful! Admin approved your request.';
            $('wdOk').classList.add('show');
            userRequestRef.off('value');
          } else if (request.status === 'rejected') {
            approvalNoticeShown = true;
            showToast('❌ Your withdrawal request was rejected by admin.', 'lose');
            userRequestRef.off('value');
          }
        });

        $('wdOk').textContent = '✅ Request submitted for admin approval. Balance will be deducted only after approval.';
        $('wdOk').classList.add('show');
        showToast('✅ Withdrawal request submitted for admin approval.', 'win');

        submitBtn.textContent = 'Request Pending';
        submitBtn.disabled = true;

        setTimeout(() => {
          $('withdrawModal').classList.remove('show');
        }, 2500);
      }).catch(err => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Request';
        $('wdError').textContent = '❌ ' + err.message;
        $('wdError').classList.add('show');
      });
    }
  });

  document.querySelectorAll('.pkg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      initAudio();
      document.querySelectorAll('.pkg-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const amt = parseInt(btn.dataset.amt, 10);
      state.selectedPackage = amt;
      document.getElementById('selectedAmt').textContent = '₹' + amt;
      submitRechargePayment();
    });
  });

  document.getElementById('rechargeClose').addEventListener('click', () => {
    document.getElementById('rechargeModal').classList.remove('show');
  });

  // ===== ADMIN SYSTEM =====

  const ADMIN_EMAIL = 'shahid2005afridi@gmail.com';
  const ADMIN_PASSWORD = 'Shahid90@';

  const adminLoginModal = $('adminLoginModal');
  const adminPanelModal = $('adminPanelModal');
  const adminError = $('adminError');
  const adminEmailInput = $('adminEmail');
  const adminPasswordInput = $('adminPassword');

  function updateAdminInfo() {
    $('adminPhase').textContent = state.phase;
    $('adminMultiplier').textContent = state.multiplier.toFixed(2) + 'x';
    $('adminNextCrash').textContent = state.forcedCrashPoint > 0 ? state.forcedCrashPoint.toFixed(2) + 'x (forced)' : 'random';
  }

  function openAdmin() {
    if (state.isAdmin) {
      adminPanelModal.classList.add('show');
      updateAdminInfo();
      updateQrPreview();
      adminLoadUsers();
      adminLoadWithdrawals();
    } else {
      adminLoginModal.classList.add('show');
      adminEmailInput.value = '';
      adminPasswordInput.value = '';
      adminError.classList.remove('show');
    }
  }

  // Admin access is hidden from normal users. Tap the Aviator logo five times to open admin login.
  let adminLogoTapCount = 0;
  let adminLogoTapTimer = null;
  const adminMenuButton = $('menuAdmin');
  const adminLogo = document.querySelector('.brand-aviator');
  if (adminLogo) {
    adminLogo.addEventListener('click', () => {
      adminLogoTapCount += 1;
      clearTimeout(adminLogoTapTimer);
      adminLogoTapTimer = setTimeout(() => { adminLogoTapCount = 0; }, 1800);
      if (adminLogoTapCount >= 5) {
        adminLogoTapCount = 0;
        openAdmin();
      }
    });
  }

  adminMenuButton.addEventListener('click', () => {
    menuDropdown.classList.remove('show');
    openAdmin();
  });

  $('adminCancelBtn').addEventListener('click', () => {
    adminLoginModal.classList.remove('show');
  });

  $('adminLoginBtn').addEventListener('click', () => {
    const email = adminEmailInput.value.trim();
    const password = adminPasswordInput.value;
    if (email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
      state.isAdmin = true;
      localStorage.setItem('aviator_admin_entry_email', ADMIN_EMAIL.toLowerCase());
      adminMenuButton.style.display = 'flex';
      adminLoginModal.classList.remove('show');
      adminPanelModal.classList.add('show');
      $('adminEmailDisplay').textContent = email;
      updateAdminInfo();
      updateQrPreview();
      showToast('✅ Admin logged in', 'win');
      fbSaveAdminAction('login', { email: email });
      setTimeout(() => { adminLoadUsers(); adminLoadWithdrawals(); }, 300);
    } else {
      adminError.classList.add('show');
      fbSaveAdminAction('failed_login', { email: email });
    }
  });

  $('adminClose').addEventListener('click', () => {
    adminPanelModal.classList.remove('show');
  });

  $('adminLogout').addEventListener('click', () => {
    state.isAdmin = false;
    // Keep the entry visible on this browser so the admin can log in again.
    adminMenuButton.style.display = 'flex';
    adminPanelModal.classList.remove('show');
    showToast('🚪 Logged out', 'lose');
    fbSaveAdminAction('logout', {});
  });

  $('adminSetCrash').addEventListener('click', () => {
    const val = parseFloat($('adminCrashPoint').value);
    if (isNaN(val) || val < 1) { showToast('❌ Enter valid crash point', 'lose'); return; }
    state.forcedCrashPoint = val;
    updateAdminInfo();
    showToast('✅ Next crash: ' + val.toFixed(2) + 'x', 'win');
    fbSaveAdminAction('set_crash', { value: val });
  });

  $('adminForceCrash').addEventListener('click', () => {
    if (state.phase === 'flying') {
      state.crashPoint = state.multiplier;
      showToast('💥 Force crash!', 'lose');
      fbSaveAdminAction('force_crash', { multiplier: state.multiplier });
    } else {
      showToast('❌ Can only force crash while flying', 'lose');
    }
  });

  // ===== IMPROVED USER MANAGEMENT =====

  let adminUsersList = [];

  function adminRenderUsers() {
    const sel = $('adminUserSelect');
    const search = ($('adminUserSearch').value || '').trim().toLowerCase();
    const previous = sel.value;
    const filtered = adminUsersList.filter(u =>
      (u.name + ' ' + u.email + ' ' + u.uid).toLowerCase().includes(search)
    );
    sel.innerHTML = '<option value="">-- Select a user --</option>';
    const list = $('adminUserList');
    if (!filtered.length) {
      list.innerHTML = '<div class="admin-user-empty">' + (adminUsersList.length ? 'No matching users found.' : 'No users found yet.') + '</div>';
    } else {
      filtered.forEach(u => {
        const opt = document.createElement('option');
        opt.value = u.uid;
        opt.textContent = u.name + ' — ' + u.email;
        sel.appendChild(opt);
      });
      list.innerHTML = filtered.map(u => {
        const rate = CURRENCIES[u.currency] ? CURRENCIES[u.currency].rate : 1;
        const balance = (u.balance * rate).toFixed(2);
        const selected = u.uid === previous;
        return '<div class="admin-user-card' + (selected ? ' selected' : '') + '">' +
          '<div class="admin-user-card-main"><div class="admin-user-card-name">' + escapeAdminText(u.name || 'No name') + '</div>' +
          '<div class="admin-user-card-email">' + escapeAdminText(u.email) + '</div>' +
          '<div class="admin-user-card-meta">UID: ' + escapeAdminText(u.uid) + '</div>' +
          '<div class="admin-user-card-balance">₹' + balance + '</div></div>' +
          '<button type="button" class="modal-btn ' + (selected ? 'primary' : 'ghost') + '" data-admin-manage-user="' + escapeAdminText(u.uid) + '">' + (selected ? 'Selected' : 'Manage') + '</button></div>';
      }).join('');
      list.querySelectorAll('[data-admin-manage-user]').forEach(btn => btn.addEventListener('click', () => {
        sel.value = btn.getAttribute('data-admin-manage-user');
        adminRenderUsers();
      }));
    }
    $('adminUserCount').textContent = 'Showing ' + filtered.length + ' of ' + adminUsersList.length + ' users';
    if (previous && filtered.some(u => u.uid === previous)) sel.value = previous;
    else if (filtered.length) sel.value = filtered[0].uid;
    adminShowSelectedUser();
  }

  function adminShowSelectedUser() {
    const uid = $('adminUserSelect').value;
    const u = adminUsersList.find(x => x.uid === uid);
    if (!u) {
      $('adminUserBalance').textContent = '—';
      $('adminUserSummary').textContent = 'Select a user to view account details.';
      return;
    }
    const rate = CURRENCIES[u.currency] ? CURRENCIES[u.currency].rate : 1;
    const dispBal = u.balance * rate;
    $('adminUserBalance').textContent = '₹' + dispBal.toFixed(2) + ' ' + u.currency;
    $('adminUserBalanceInput').value = dispBal.toFixed(2);
    const created = u.createdAt ? new Date(u.createdAt).toLocaleString() : 'Not available';
    $('adminUserSummary').innerHTML = '<strong>' + escapeAdminText(u.name) + '</strong><br>' +
      escapeAdminText(u.email) + '<br><span style="color:#8b949e">UID: ' + escapeAdminText(u.uid) +
      '</span><br>Joined: ' + escapeAdminText(created);
  }

  function escapeAdminText(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }

  $('adminUserSearch').addEventListener('input', adminRenderUsers);
  $('adminUserSelect').addEventListener('change', adminShowSelectedUser);
  $('adminRefreshUsers').addEventListener('click', adminLoadUsers);

  $('adminRefreshWithdrawals').addEventListener('click', adminLoadWithdrawals);

  function adminLoadWithdrawals() {
    const list = $('adminWithdrawalList');
    const count = $('adminWithdrawalCount');
    if (!state.isAdmin || !window.firebaseReady || !window.db) {
      count.textContent = 'Admin login and Firebase connection required.';
      list.innerHTML = '<div class="admin-user-empty">Requests unavailable.</div>';
      return;
    }
    count.textContent = 'Loading withdrawal requests...';
    list.innerHTML = '<div class="admin-user-empty">Loading...</div>';
    window.db.ref('withdrawals').once('value').then(snap => {
      const raw = snap.val() || {};
      const rows = Object.keys(raw).map(id => ({ id, ...(raw[id] || {}) }))
        .sort((a,b) => (Number(b.timestamp)||0) - (Number(a.timestamp)||0));
      count.textContent = rows.length + ' withdrawal request(s)';
      if (!rows.length) {
        list.innerHTML = '<div class="admin-user-empty">No withdrawal requests yet.</div>';
        return;
      }
      list.innerHTML = rows.map(r => {
        const when = r.timestamp ? new Date(Number(r.timestamp)).toLocaleString('en-IN') : escapeAdminText(r.requestedAt || 'Time unavailable');
        return '<div class="admin-user-card"><div class="admin-user-card-main">' +
          '<div class="admin-user-card-name">₹' + escapeAdminText(r.amount || '0') + ' · ' + escapeAdminText(r.status || 'pending').toUpperCase() + '</div>' +
          '<div class="admin-user-card-email">' + escapeAdminText(r.userName || 'User') + ' · ' + escapeAdminText(r.userEmail || '') + '</div>' +
          '<div class="admin-user-card-meta">UID: ' + escapeAdminText(r.userId || '—') + '</div>' +
          '<div class="admin-user-card-meta">' + escapeAdminText(r.method || '') + ' · ' + escapeAdminText(r.account || '') + (r.ifsc ? ' · IFSC ' + escapeAdminText(r.ifsc) : '') + '</div>' +
          '<div class="admin-user-card-meta">Holder: ' + escapeAdminText(r.holderName || '—') + ' · ' + escapeAdminText(when) + '</div>' +
          (String(r.status || 'pending').toLowerCase() === 'pending' ?
            '<div style="display:flex;gap:8px;margin-top:10px;"><button type="button" class="modal-btn primary" data-withdraw-approve="' + escapeAdminText(r.id) + '">Approve</button><button type="button" class="modal-btn danger" data-withdraw-reject="' + escapeAdminText(r.id) + '">Reject</button></div>' : '') +
          '</div></div>';
      }).join('');
      list.querySelectorAll('[data-withdraw-approve]').forEach(btn => btn.addEventListener('click', () => adminDecideWithdrawal(btn.getAttribute('data-withdraw-approve'), 'approved')));
      list.querySelectorAll('[data-withdraw-reject]').forEach(btn => btn.addEventListener('click', () => adminDecideWithdrawal(btn.getAttribute('data-withdraw-reject'), 'rejected')));
    }).catch(err => {
      count.textContent = 'Could not load requests: ' + escapeAdminText(err.message || 'Database error');
      list.innerHTML = '<div class="admin-user-empty">Check Firebase database permissions.</div>';
    });
  }

  async function adminDecideWithdrawal(requestId, decision) {
    if (!state.isAdmin || !window.firebaseReady || !window.db || !requestId) {
      showToast('Admin login and Firebase connection required.', 'lose');
      return;
    }
    const requestRef = window.db.ref('withdrawals/' + requestId);
    try {
      const snap = await requestRef.once('value');
      const req = snap.val();
      if (!req || String(req.status || 'pending').toLowerCase() !== 'pending') {
        showToast('This request has already been processed.', '');
        adminLoadWithdrawals();
        return;
      }
      if (decision === 'approved') {
        const balanceRef = window.db.ref('users/' + req.userId + '/balance');
        const amountUSD = Number(req.amountUSD);
        if (!Number.isFinite(amountUSD) || amountUSD <= 0) throw new Error('Invalid withdrawal amount.');
        const tx = await balanceRef.transaction(current => {
          if (!current || typeof current.amount !== 'number' || current.amount < amountUSD) return;
          return { ...current, amount: Number((current.amount - amountUSD).toFixed(2)), timestamp: Date.now() };
        });
        if (!tx.committed) throw new Error('User balance is insufficient; request was not approved.');
        const now = Date.now();
        await requestRef.update({ status: 'approved', approvedAt: now, approvedBy: state.user.email || 'admin' });
        await window.db.ref('users/' + req.userId + '/withdrawal').set({
          lastWithdrawal: now, cooldownEnd: now + CONFIG.withdrawalCooldown,
          lastAmount: Number(req.amount), lastMethod: req.method || ''
        });
        fbSaveAdminAction('approve_withdrawal', { requestId, userId: req.userId, amount: req.amount });
        showToast('Withdrawal approved successfully.', 'win');
      } else {
        await requestRef.update({ status: 'rejected', rejectedAt: Date.now(), rejectedBy: state.user.email || 'admin' });
        fbSaveAdminAction('reject_withdrawal', { requestId, userId: req.userId, amount: req.amount });
        showToast('Withdrawal request rejected.', '');
      }
      adminLoadWithdrawals();
    } catch (err) {
      showToast('Could not process request: ' + (err.message || 'Database error'), 'lose');
    }
  }

  function adminLoadUsers() {
    if (!window.firebaseReady || !window.db) {
      $('adminUserCount').textContent = 'Firebase connection unavailable';
      $('adminUserSelect').innerHTML = '<option value="">-- Firebase unavailable --</option>';
      $('adminUserList').innerHTML = '<div class="admin-user-empty">Firebase connection unavailable.</div>';
      return;
    }
    const sel = $('adminUserSelect');
    sel.innerHTML = '<option value="">-- Loading users... --</option>';
    $('adminUserCount').textContent = 'Loading users...';

    window.db.ref('users').once('value').then(snap => {
      const data = snap.val() || {};
      adminUsersList = Object.keys(data).map(uid => {
        const u = data[uid] || {};
        const bal = (u.balance && Number(u.balance.amount)) || 0;
        const curr = (u.balance && u.balance.currency) || 'INR';
        const name = (u.profile && u.profile.name) || u.name || 'No name';
        const email = (u.profile && u.profile.email) || u.email || uid;
        const lastWithdrawal = (u.withdrawal && u.withdrawal.lastWithdrawal) || 0;
        const cooldownEnd = (u.withdrawal && u.withdrawal.cooldownEnd) || 0;
        const createdAt = (u.profile && u.profile.createdAt) || u.createdAt || 0;
        return { uid, email, name, balance: bal, currency: curr, lastWithdrawal, cooldownEnd, createdAt };
      });
      adminUsersList.sort((a, b) => b.createdAt - a.createdAt);
      adminRenderUsers();
    }).catch(err => {
      sel.innerHTML = '<option value="">-- Error loading users --</option>';
      $('adminUserList').innerHTML = '<div class="admin-user-empty">Could not load users. Please refresh.</div>';
      $('adminUserCount').textContent = 'Could not load users: ' + err.message;
      console.log('Admin load users error:', err);
    });
  }

  function adminGetSelectedUser() {
    const uid = $('adminUserSelect').value;
    if (!uid) { showToast('❌ Select a user', 'lose'); return null; }
    const u = adminUsersList.find(x => x.uid === uid);
    if (!u) { showToast('❌ User not found', 'lose'); return null; }
    return u;
  }

  $('adminUserSetBal').addEventListener('click', () => {
    const u = adminGetSelectedUser();
    if (!u) return;
    const inputVal = parseFloat($('adminUserBalanceInput').value);
    if (isNaN(inputVal) || inputVal < 0) { showToast('❌ Invalid amount', 'lose'); return; }
    const usdVal = inputVal / CURRENCIES.INR.rate;
    window.db.ref('users/' + u.uid + '/balance').set({
      amount: usdVal, currency: 'INR', timestamp: Date.now()
    }).then(() => {
      showToast('✅ ' + u.name + ' set to ₹' + inputVal.toFixed(2), 'win');
      fbSaveAdminAction('set_user_balance', { uid: u.uid, value: inputVal });
      adminLoadUsers();
    }).catch(err => showToast('❌ ' + err.message, 'lose'));
  });

  $('adminUserAddBal').addEventListener('click', () => {
    const u = adminGetSelectedUser();
    if (!u) return;
    const addVal = 500;
    const addUSD = addVal / CURRENCIES.INR.rate;
    const newBal = u.balance + addUSD;
    window.db.ref('users/' + u.uid + '/balance').set({
      amount: newBal, currency: 'INR', timestamp: Date.now()
    }).then(() => {
      showToast('✅ Added ₹500 to ' + u.name, 'win');
      fbSaveAdminAction('add_user_balance', { uid: u.uid, added: addVal });
      adminLoadUsers();
    }).catch(err => showToast('❌ ' + err.message, 'lose'));
  });

  $('adminUserAddCustom').addEventListener('click', () => {
    const u = adminGetSelectedUser();
    if (!u) return;
    const amtStr = prompt('Enter amount to add (₹):', '100');
    if (!amtStr) return;
    const amt = parseFloat(amtStr);
    if (isNaN(amt) || amt <= 0) { showToast('❌ Invalid amount', 'lose'); return; }

    const addUSD = amt / CURRENCIES.INR.rate;
    const newBal = u.balance + addUSD;

    window.db.ref('users/' + u.uid + '/balance').set({
      amount: newBal, currency: 'INR', timestamp: Date.now()
    }).then(() => {
      showToast('✅ Added ₹' + amt + ' to ' + u.name, 'win');
      fbSaveAdminAction('add_user_balance', { uid: u.uid, added: amt });
      adminLoadUsers();
    }).catch(err => showToast('❌ ' + err.message, 'lose'));
  });

  $('adminUserEditName').addEventListener('click', () => {
    const u = adminGetSelectedUser();
    if (!u) return;
    const newName = prompt('Enter new name for ' + u.email + ':', u.name);
    if (!newName || newName.trim() === '') return;

    window.db.ref('users/' + u.uid + '/profile/name').set(newName.trim())
      .then(() => {
        showToast('✅ Name updated to "' + newName + '"', 'win');
        fbSaveAdminAction('edit_user_name', { uid: u.uid, newName: newName });
        adminLoadUsers();
      })
      .catch(err => showToast('❌ ' + err.message, 'lose'));
  });

  $('adminUserReset50').addEventListener('click', () => {
    const u = adminGetSelectedUser();
    if (!u) return;
    if (!confirm('Reset ' + u.email + ' to ₹50?')) return;
    const reset50USD = 50 / CURRENCIES.INR.rate;
    window.db.ref('users/' + u.uid + '/balance').set({
      amount: reset50USD, currency: 'INR', timestamp: Date.now()
    }).then(() => {
      showToast('🎁 ' + u.name + ' reset to ₹50', 'win');
      fbSaveAdminAction('reset_user_balance', { uid: u.uid, value: 50 });
      adminLoadUsers();
    }).catch(err => showToast('❌ ' + err.message, 'lose'));
  });

  $('adminUserResetWithdrawal').addEventListener('click', () => {
    const u = adminGetSelectedUser();
    if (!u) return;
    if (!confirm('Reset 24h withdrawal cooldown for ' + u.email + '?')) return;

    window.db.ref('users/' + u.uid + '/withdrawal').remove()
      .then(() => {
        showToast('✅ Withdrawal cooldown reset for ' + u.name, 'win');
        fbSaveAdminAction('reset_withdrawal_cooldown', { uid: u.uid });
        adminLoadUsers();
      })
      .catch(err => showToast('❌ ' + err.message, 'lose'));
  });

  $('adminUserDelete').addEventListener('click', () => {
    const u = adminGetSelectedUser();
    if (!u) return;
    if (!confirm('⚠️ DELETE ' + u.email + ' data from DB?')) return;
    window.db.ref('users/' + u.uid).remove().then(() => {
      showToast('🗑️ Deleted', 'lose');
      fbSaveAdminAction('delete_user_data', { uid: u.uid });
      adminLoadUsers();
    }).catch(err => showToast('❌ ' + err.message, 'lose'));
  });

  $('adminSetBalance').addEventListener('click', () => {
    const val = parseFloat($('adminBalance').value);
    if (isNaN(val) || val < 0) { showToast('❌ Invalid', 'lose'); return; }
    state.balance = val / CURRENCIES.INR.rate;
    updateBalanceUI();
    showToast('✅ Your balance: ₹' + val, 'win');
    fbSaveAdminAction('set_my_balance', { value: val });
  });

  $('adminAddBalance').addEventListener('click', () => {
    state.balance += 10000 / CURRENCIES.INR.rate;
    updateBalanceUI();
    showToast('✅ Added ₹10,000', 'win');
  });

  $('adminSkipCountdown').addEventListener('click', () => {
    if (state.phase === 'countdown') {
      clearInterval(countdownTimer);
      state.countdown = 0;
      countdownOverlay.classList.add('hidden');
      startFlying();
      showToast('⏩ Round started', 'win');
    } else {
      showToast('❌ Skip Countdown only works during countdown', 'lose');
    }
  });

  $('adminResetGame').addEventListener('click', () => {
    if (!confirm('Reset the current round? Active bets will be returned. Your balance and history will stay safe.')) return;
    clearInterval(countdownTimer);
    cancelAnimationFrame(rafId);
    [1, 2].forEach(id => {
      const panel = state.panels[id];
      if (panel.active && !panel.cashedOut && panel.bet > 0) state.balance += panel.bet;
      panel.bet = 0;
      panel.active = false;
      panel.cashedOut = false;
      panel.btnMode = 'bet';
    });
    state.phase = 'idle';
    state.multiplier = 1;
    state.crashPoint = 1;
    state.countdown = CONFIG.countdownSeconds;
    trail.length = 0;
    countdownOverlay.classList.remove('hidden');
    multiplierEl.classList.remove('crashed');
    multiplierEl.textContent = '1.00x';
    statusText.textContent = '';
    updateBalanceUI();
    refreshAllPanelUI();
    updateAdminInfo();
    showToast('🔄 Round reset — bets returned', 'win');
    startCountdown();
  });

  resizeCanvas();
  updateBalanceUI();
  renderHistory();
  refreshAllPanelUI();
  fbLoadQrCode();
  renderBetList();
  updateWithdrawButtonUI();

  document.body.addEventListener('touchstart', initAudio, { once: true, passive: true });
  document.body.addEventListener('click', initAudio, { once: true });

  setInterval(() => {
    if (state.user) updateWithdrawButtonUI();
  }, 1000);

  setTimeout(startCountdown, 800);

  }

})();
