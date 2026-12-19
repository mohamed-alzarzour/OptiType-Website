export const languages = {
  en: 'English',
  tr: 'Türkçe',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    // Nav & Global
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.download': 'Download',
    'nav.docs': 'Documentation',
    'menu.title': 'Menu',
    'footer.desc': 'ML-powered hands-free eye-tracking typing system. Free & open-source.',
    'footer.tagline': 'PySide6 · MediaPipe · scikit-learn · 100% Offline',

    // Hero
    'hero.badge': 'v8.0 · PySide6 Desktop Overlay · No Special Hardware',
    'hero.title1': 'Type with your',
    'hero.title2': 'eyes.',
    'hero.desc': 'OptiType transforms any standard webcam into a gaze-controlled keyboard and translucent desktop overlay — with offline EN/TR word prediction, 3D head-pose compensation, and 5 ML models.',
    'hero.cta': 'Download Free',
    'hero.docs': 'Documentation',
    'hero.tracking': 'Tracking Active · VIDEO Mode',

    // Typing demo
    'demo.label': 'eye-typed',

    // Stats
    'stats.accuracy': 'Holdout Accuracy',
    'stats.models': 'ML Models',
    'stats.zones': 'Gaze Zones',
    'stats.latency': 'Tracking FPS',

    // How it works
    'how.label': 'Pipeline',
    'how.title': 'How It Works',
    'how.desc': 'Four real-time stages running locally on your device with zero cloud dependency.',
    'how.s1': 'Webcam Capture',
    'how.s1d': 'Non-blocking QThread stream from any webcam',
    'how.s2': 'Face & Iris Mesh',
    'how.s2d': '478 3D landmarks + head-pose matrix + blink gate',
    'how.s3': 'ML Classification',
    'how.s3d': '11 gaze & pose features → 6 zones',
    'how.s4': 'Overlay & Type',
    'how.s4d': 'Dwell + word prediction → OS-wide typing',

    // Features
    'feat.label': 'Capabilities',
    'feat.title': 'Built for Real-World Hands-Free Typing',
    'feat.1': 'Transparent Desktop Overlay',
    'feat.1d': 'See Chrome, editors, or chat apps behind the 6-zone glass grid and type directly into them.',
    'feat.2': '5 ML Algorithms',
    'feat.2d': 'MLP, SVM, KNN, Random Forest, and Gradient Boosting with honest cross-session CV.',
    'feat.3': 'Word Prediction (EN & TR)',
    'feat.3d': 'Offline frequency autocomplete + Turkish alphabet support (Ç, Ğ, İ, Ö, Ş, Ü).',
    'feat.4': '100% Offline & Private',
    'feat.4d': 'All computer vision and ML training runs locally — no frames leave your machine.',
    'feat.5': 'Hands-Free Gaze Nav',
    'feat.5d': 'Navigate the dashboard, calibration, and typing layers using only your eyes.',
    'feat.6': 'Blink & Head-Pose Aware',
    'feat.6d': 'EAR blink filtering holds dwell smoothly; 3D yaw/pitch/roll boosts stability.',
    'feat.7': 'Interactive Analytics',
    'feat.7d': 'Embedded Matplotlib confusion matrices, gaze cluster maps, and 1-click PDF reports.',
    'feat.8': 'Quick 12s Calibration',
    'feat.8d': 'Fast startup calibration plus full multi-round session quality evaluation.',

    // Showcase
    'show.analytics.label': 'Analytics & Insights',
    'show.analytics.title': 'Native Training Insights & PDF Reports',
    'show.analytics.desc': 'Compare all 5 ML classifiers side-by-side with holdout, stratified CV, and cross-session metrics. Inspect high-contrast confusion matrices, feature importance, and gaze area maps right inside the PySide6 interface.',
    'show.analytics.f1': '7 interactive embedded Matplotlib charts',
    'show.analytics.f2': 'Real accuracy impact before & after each calibration',
    'show.analytics.f3': 'One-click multi-page PDF export',
    'show.grid.label': 'PySide6 Interface',
    'show.grid.title': 'Clean 6-Zone Typing Workspace & Overlay',
    'show.grid.desc': 'Large edge-to-edge target cards with smooth rising dwell gradients, zero camera overlap, live word prediction chips, numbers & symbols layer, and instant translucent Desktop Overlay mode.',

    // Tech & CTA
    'tech.label': 'Built With',
    'cta.title': 'Ready to try OptiType v8.0?',
    'cta.desc': 'Free, open-source, and 100% offline. Native Linux (.deb / .AppImage / .tar.gz) & Windows 10/11 (.exe / portable .zip) builds.',
    'cta.btn': 'Get Started',

    // About
    'about.title': 'About OptiType',
    'about.text': 'Developed by Mohamed Alzarzour at Karabük University (Computer Engineering), under the supervision of Dr. Öğr. Üyesi Ammar Mohammed Ali Al-Qadasi.',
    'about.problem.title': 'The Problem',
    'about.problem.desc': 'Commercial eye-tracking assistive hardware often costs $5,000–$15,000 and relies on specialized infrared sensors, leaving hands-free communication out of reach for most people with motor disabilities.',
    'about.solution.title': 'The Solution',
    'about.solution.desc': 'OptiType is a free, open-source, software-only desktop application powered by PySide6, MediaPipe, and scikit-learn. Using only a standard webcam, it enables real-time gaze typing, offline word prediction, and OS-wide desktop overlay input.',
    'about.details.title': 'Project Details',
    'about.details.dev': 'Developer',
    'about.details.sup': 'Supervisor',
    'about.details.dept': 'Department',
    'about.details.dept_val': 'Computer Engineering',
    'about.details.uni': 'University',
    'about.details.uni_val': 'Karabük University',

    // Download
    'dl.badge': 'Download',
    'dl.title': 'Get OptiType v8.0',
    'dl.desc': 'Standalone desktop application — 100% offline with zero cloud dependencies.',
    'dl.recommended': 'Recommended',
    'dl.requirements': 'System Requirements',
    'dl.source': 'View Source & Releases on GitHub',
    'dl.linux.sub': 'Debian 12+ / Ubuntu 22.04+ (x86_64)',
    'dl.linux.btn': 'Download .deb Package',
    'dl.linux.req1': 'Standard Webcam (720p+)',
    'dl.linux.req2': 'Debian / Ubuntu Linux (x64)',
    'dl.linux.req3': 'Optional: xdotool or wtype for OS-wide typing',
    'dl.win.sub': 'Windows 10 / 11 (64-bit)',
    'dl.win.btn': 'Download Installer (.exe)',
    'dl.win.req1': 'Standard Webcam (720p+)',
    'dl.win.req2': 'Windows 10 / 11 (64-bit) — no Python needed',
    'dl.win.req3': 'Native Win32 SendInput OS typing built-in',
    'dl.install_cmd': 'Install via terminal on Debian/Ubuntu:',

    // Docs
    'docs.title': 'Documentation',
    'docs.subtitle': 'Complete user guide and technical architecture reference for OptiType v8.0 (PySide6).',
    'docs.contents': 'Contents',
    'docs.technical': 'Technical',

    // 404
    '404.title': 'Lost in the Gaze Grid',
    '404.desc': "The eye-tracking system couldn't locate the page you're looking for. It may have moved or never existed.",
    '404.cta': 'Return Home',
  },
  tr: {
    'nav.home': 'Ana Sayfa',
    'nav.about': 'Hakkında',
    'nav.download': 'İndir',
    'nav.docs': 'Belgeler',
    'menu.title': 'Menü',
    'footer.desc': 'Makine öğrenmesi destekli eller serbest göz takip yazma sistemi. Ücretsiz ve açık kaynak.',
    'footer.tagline': 'PySide6 · MediaPipe · scikit-learn · %100 Çevrimdışı',

    'hero.badge': 'v8.0 · PySide6 Masaüstü Katmanı · Özel Donanım Gerekmez',
    'hero.title1': 'Gözlerinizle',
    'hero.title2': 'yazın.',
    'hero.desc': 'OptiType, herhangi bir standart web kamerasını bakış kontrollü bir klavyeye ve şeffaf masaüstü katmanına dönüştürür — çevrimdışı TR/EN kelime tahmini, 3B baş duruşu telafisi ve 5 ML modeli ile.',
    'hero.cta': 'Ücretsiz İndir',
    'hero.docs': 'Belgeler',
    'hero.tracking': 'İzleme Aktif · VIDEO Modu',

    'demo.label': 'göz ile yazıldı',

    'stats.accuracy': 'Test Doğruluğu',
    'stats.models': 'ML Modeli',
    'stats.zones': 'Bakış Bölgesi',
    'stats.latency': 'İzleme FPS',

    'how.label': 'İşlem Hattı',
    'how.title': 'Nasıl Çalışır',
    'how.desc': 'Bulut bağımlılığı olmadan cihazınızda gerçek zamanlı çalışan dört aşama.',
    'how.s1': 'Kamera Yakalama',
    'how.s1d': 'Herhangi bir kameradan kesintisiz QThread akışı',
    'how.s2': 'Yüz ve İris Ağı',
    'how.s2d': '478 3B nokta + baş duruşu matrisi + göz kırpma filtresi',
    'how.s3': 'ML Sınıflandırma',
    'how.s3d': '11 bakış ve baş özelliği → 6 bölge',
    'how.s4': 'Katman ve Yazma',
    'how.s4d': 'Bekleme + kelime tahmini → tüm uygulamalara yazma',

    'feat.label': 'Yetenekler',
    'feat.title': 'Gerçek Dünya Kullanımı İçin Tasarlandı',
    'feat.1': 'Şeffaf Masaüstü Katmanı',
    'feat.1d': '6 bölgeli cam ızgara arkasından Chrome, editör veya sohbet uygulamalarını görün ve doğrudan yazın.',
    'feat.2': '5 ML Algoritması',
    'feat.2d': 'MLP, SVM, KNN, Random Forest ve Gradient Boosting + oturumlar arası çapraz doğrulama.',
    'feat.3': 'Kelime Tahmini (TR & EN)',
    'feat.3d': 'Çevrimdışı otomatik tamamlama ve tam Türkçe alfabe desteği (Ç, Ğ, İ, Ö, Ş, Ü).',
    'feat.4': '%100 Çevrimdışı ve Gizli',
    'feat.4d': 'Tüm görüntü işleme ve model eğitimi cihazda çalışır — hiçbir veri dışarı çıkmaz.',
    'feat.5': 'Eller Serbest Gezinme',
    'feat.5d': 'Ana ekran, kalibrasyon ve yazma katmanlarında yalnızca gözlerinizle gezinin.',
    'feat.6': 'Kırpma ve Baş Duruşu',
    'feat.6d': 'EAR göz kırpma filtresi beklemeyi korur; 3B baş açıları kararlılığı artırır.',
    'feat.7': 'Etkileşimli Analitikler',
    'feat.7d': 'Gömülü Matplotlib karmaşıklık matrisleri, bakış haritaları ve tek tıkla PDF raporu.',
    'feat.8': '12 Saniyelik Hızlı Kalibrasyon',
    'feat.8d': 'Hızlı başlangıç uyarlaması ve otomatik oturum kalite değerlendirmesi.',

    'show.analytics.label': 'Analitik ve Raporlar',
    'show.analytics.title': 'Gömülü Eğitim Analizleri ve PDF Raporları',
    'show.analytics.desc': '5 ML algoritmasını test, katmanlı CV ve oturumlar arası doğrulukla karşılaştırın. Yüksek kontrastlı karmaşıklık matrislerini, özellik önemini ve bakış küme haritalarını doğrudan PySide6 arayüzünde inceleyin.',
    'show.analytics.f1': '7 etkileşimli gömülü Matplotlib grafiği',
    'show.analytics.f2': 'Her kalibrasyondan önce ve sonra gerçek doğruluk etkisi',
    'show.analytics.f3': 'Tek tıkla çok sayfalı PDF dışa aktarım',
    'show.grid.label': 'PySide6 Arayüzü',
    'show.grid.title': 'Temiz 6 Bölgeli Yazma Alanı ve Masaüstü Katmanı',
    'show.grid.desc': 'Yumuşak yükselen bekleme göstergeli geniş hedef kartları, çakışmayan canlı kamera çubuğu, kelime tahmini butonları, sayı/sembol katmanı ve anında şeffaf Masaüstü Katmanı modu.',

    'tech.label': 'Kullanılan Teknolojiler',
    'cta.title': 'OptiType v8.0 denemeye hazır mısınız?',
    'cta.desc': 'Ücretsiz, açık kaynaklı ve %100 çevrimdışı. Linux (.deb / .AppImage / .tar.gz) ve Windows 10/11 (.exe / taşınabilir .zip) sürümleri.',
    'cta.btn': 'Başla',

    'about.title': 'OptiType Hakkında',
    'about.text': "Karabük Üniversitesi Bilgisayar Mühendisliği bölümünde Dr. Öğr. Üyesi Ammar Mohammed Ali Al-Qadasi danışmanlığında Mohamed Alzarzour tarafından geliştirilmiştir.",
    'about.problem.title': 'Problem',
    'about.problem.desc': 'Ticari göz takip destekli yazma donanımları genellikle 5.000–15.000 dolar maliyetlidir ve özel kızılötesi sensörlere ihtiyaç duyar; bu durum motor engelli bireyler için büyük bir erişilebilirlik engeli oluşturur.',
    'about.solution.title': 'Çözüm',
    'about.solution.desc': 'OptiType, PySide6, MediaPipe ve scikit-learn ile geliştirilmiş ücretsiz, açık kaynaklı ve tamamen yazılımsal bir masaüstü uygulamasıdır. Standart bir web kamerası ile gerçek zamanlı gözle yazma, kelime tahmini ve şeffaf masaüstü katmanı sunar.',
    'about.details.title': 'Proje Bilgileri',
    'about.details.dev': 'Geliştirici',
    'about.details.sup': 'Danışman',
    'about.details.dept': 'Bölüm',
    'about.details.dept_val': 'Bilgisayar Mühendisliği',
    'about.details.uni': 'Üniversite',
    'about.details.uni_val': 'Karabük Üniversitesi',

    'dl.badge': 'İndir',
    'dl.title': 'OptiType v8.0 İndir',
    'dl.desc': 'Bağımsız masaüstü uygulaması — bulut bağımlılığı olmadan %100 çevrimdışı.',
    'dl.recommended': 'Önerilen',
    'dl.requirements': 'Sistem Gereksinimleri',
    'dl.source': "GitHub'da Kaynak Kodu ve Sürümleri Görüntüle",
    'dl.linux.sub': 'Debian 12+ / Ubuntu 22.04+ (x86_64)',
    'dl.linux.btn': '.deb Paketini İndir',
    'dl.linux.req1': 'Standart Web Kamerası (720p+)',
    'dl.linux.req2': 'Debian / Ubuntu Linux (x64)',
    'dl.linux.req3': 'İsteğe bağlı: Sistem geneli yazma için xdotool veya wtype',
    'dl.win.sub': 'Windows 10 / 11 (64-bit)',
    'dl.win.btn': 'Kurucuyu İndir (.exe)',
    'dl.win.req1': 'Standart Web Kamerası (720p+)',
    'dl.win.req2': 'Windows 10 / 11 (64-bit) — Python gerekmez',
    'dl.win.req3': 'Yerleşik Win32 SendInput sistem geneli yazma',
    'dl.install_cmd': 'Debian/Ubuntu terminal kurulumu:',

    'docs.title': 'Belgeler',
    'docs.subtitle': 'OptiType v8.0 (PySide6) için kapsamlı kullanıcı kılavuzu ve teknik mimari referansı.',
    'docs.contents': 'İçindekiler',
    'docs.technical': 'Teknik',

    '404.title': 'Bakış Izgarasında Kaybolduk',
    '404.desc': 'Aradığınız sayfa bulunamadı. Taşınmış veya hiç var olmamış olabilir.',
    '404.cta': 'Ana Sayfaya Dön',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const parts = url.pathname.split('/');
  for (const part of parts) {
    if (part in ui) return part as Lang;
  }
  return defaultLang;
}

export function switchLangPath(url: URL, targetLang: Lang, base: string): string {
  const cleanPath = base ? url.pathname.replace(new RegExp(`^${base}`), '') : url.pathname;
  const parts = cleanPath.split('/').filter(Boolean);
  if (parts.length > 0 && parts[0] in ui) {
    parts[0] = targetLang;
    return `${base}/${parts.join('/')}${cleanPath.endsWith('/') ? '/' : ''}`;
  }
  return `${base}/${targetLang}/`;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
