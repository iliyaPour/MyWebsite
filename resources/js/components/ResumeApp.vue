<template>
  <div 
    class="dark ag-canvas text-slate-100 min-h-screen font-sans selection:bg-sky-500/35 selection:text-white relative overflow-hidden" 
    :dir="locale === 'fa' ? 'rtl' : 'ltr'"
  >
    
    <!-- Top Scroll Progress Bar -->
    <div 
      class="fixed top-0 left-0 right-0 h-[2px] z-50 transition-all duration-150 bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 shadow-[0_0_10px_rgba(56,189,248,0.55)]"
      :style="{ width: scrollProgress + '%' }"
    ></div>

    <!-- Ambient Space Aurora Layers + Subtle Tactile Grain -->
    <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div 
        class="absolute -top-44 right-1/4 w-[600px] h-[600px] rounded-full blur-[160px] animate-aurora"
        style="background: radial-gradient(circle, rgba(56, 189, 248, 0.11), transparent 70%);"
      ></div>
      <div 
        class="absolute top-1/3 -left-32 w-[520px] h-[520px] rounded-full blur-[160px] animate-aurora"
        style="background: radial-gradient(circle, rgba(99, 102, 241, 0.09), transparent 70%); animation-delay: 4s;"
      ></div>
      <div 
        class="absolute -bottom-32 right-10 w-[500px] h-[500px] rounded-full blur-[160px] animate-aurora"
        style="background: radial-gradient(circle, rgba(168, 85, 247, 0.07), transparent 70%); animation-delay: 7s;"
      ></div>
      <div class="absolute inset-0 ag-noise"></div>
    </div>

    <!-- Real-Time Three.js Cosmic 3D WebGL Background -->
    <AntigravityScene3D />

    <!-- FLOATING GLASS ISLAND NAVBAR -->
    <header class="fixed top-3 sm:top-4 left-0 right-0 z-40 px-3 sm:px-6 transition-all duration-300 no-print pointer-events-none">
      <div 
        :class="[
          isScrolled 
            ? 'ag-glass-strong py-2.5 px-3.5 sm:px-5 shadow-2xl shadow-black/60' 
            : 'ag-glass py-3 px-4 sm:px-6',
          'max-w-6xl mx-auto rounded-2xl sm:rounded-full flex items-center justify-between relative transition-all duration-300 pointer-events-auto'
        ]"
      >
        
        <!-- Social Icons & Admin Login -->
        <div class="flex items-center gap-2">
          <a 
            href="https://github.com/iliyaPour" 
            target="_blank" 
            rel="noopener noreferrer"
            class="w-9 h-9 rounded-full ag-glass-pill hover:border-sky-400/45 hover:text-sky-300 hover:bg-white/[0.08] text-slate-300 flex items-center justify-center transition-all duration-300"
            title="GitHub: iliyaPour"
            aria-label="GitHub"
          >
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>

          <a 
            href="https://t.me/TheOgDAWG" 
            target="_blank" 
            rel="noopener noreferrer"
            class="w-9 h-9 rounded-full ag-glass-pill hover:border-sky-400/45 hover:text-sky-300 hover:bg-white/[0.08] text-slate-300 flex items-center justify-center transition-all duration-300"
            title="Telegram: @TheOgDAWG"
            aria-label="Telegram"
          >
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
            </svg>
          </a>

          <router-link
            to="/admin"
            class="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-sky-400/15 border border-white/10 hover:border-sky-400/40 text-slate-200 hover:text-white flex items-center gap-1.5 transition-all duration-300 text-xs font-bold shrink-0 cursor-pointer"
            title="ورود به پنل مدیریت"
          >
            <Lock class="w-3.5 h-3.5 text-sky-400" />
            <span>ورود مدیر</span>
          </router-link>
        </div>

        <!-- Centered Glass Pill Navigation -->
        <nav class="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.025] border border-white/[0.07] text-xs font-bold text-slate-300 absolute left-1/2 -translate-x-1/2">
          <a 
            v-for="item in navLinks" 
            :key="item.href"
            :href="item.href" 
            :class="[
              activeSection === item.href.replace('#', '') 
                ? 'bg-white/[0.12] text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]' 
                : 'hover:text-white hover:bg-white/[0.05] border border-transparent',
              'px-4 py-1.5 rounded-full transition-all duration-250'
            ]"
          >
            {{ item.name[locale] }}
          </a>
        </nav>

        <!-- Minimalist Developer Brand Wordmark -->
        <div class="flex items-center gap-2.5">
          <a href="#home" class="group flex items-center gap-2" title="ایلیا پورزنجانی">
            <span class="font-mono text-xs font-bold text-sky-400/90 bg-sky-500/10 border border-sky-400/20 px-2 py-0.5 rounded-lg group-hover:border-sky-400/45 transition-colors">
              &lt;/&gt;
            </span>
            <span class="text-lg sm:text-xl font-black tracking-tight text-white">
              iliya<span class="text-sky-400">.</span>
            </span>
          </a>

          <button 
            @click="isMobileMenuOpen = !isMobileMenuOpen" 
            class="lg:hidden w-9 h-9 rounded-full ag-glass-pill text-slate-200 hover:text-white flex items-center justify-center transition cursor-pointer"
            aria-label="منو"
          >
            <X v-if="isMobileMenuOpen" class="w-4 h-4" />
            <Menu v-else class="w-4 h-4" />
          </button>
        </div>

      </div>

      <!-- Mobile Menu Glass Dropdown -->
      <transition 
        enter-active-class="transition duration-200 ease-out" 
        enter-from-class="transform -translate-y-3 opacity-0 scale-95" 
        enter-to-class="transform translate-y-0 opacity-100 scale-100" 
        leave-active-class="transition duration-150 ease-in" 
        leave-from-class="transform translate-y-0 opacity-100 scale-100" 
        leave-to-class="transform -translate-y-3 opacity-0 scale-95"
      >
        <div v-if="isMobileMenuOpen" class="lg:hidden max-w-6xl mx-auto mt-2.5 rounded-2xl ag-glass-strong px-4 py-4 space-y-1.5 shadow-2xl pointer-events-auto">
          <a 
            v-for="item in navLinks" 
            :key="item.href"
            :href="item.href" 
            @click="isMobileMenuOpen = false"
            :class="[
              activeSection === item.href.replace('#', '')
                ? 'bg-white/10 text-white border border-white/15'
                : 'text-slate-300 hover:bg-white/[0.05] hover:text-white border border-transparent',
              'block py-2.5 px-4 rounded-xl text-sm font-bold transition'
            ]"
          >
            {{ item.name[locale] }}
          </a>

          <router-link 
            to="/admin" 
            @click="isMobileMenuOpen = false"
            class="py-2.5 px-4 rounded-xl text-sm font-bold text-sky-300 bg-sky-500/10 border border-sky-400/20 hover:bg-sky-500/20 transition flex items-center justify-between"
          >
            <span>ورود مدیر</span>
            <Lock class="w-4 h-4" />
          </router-link>
        </div>
      </transition>
    </header>

    <!-- PADDING FOR FLOATING NAVBAR -->
    <div class="h-20 sm:h-24"></div>

    <!-- SECTION 1: HERO (Editorial Split Architecture) -->
    <section id="home" class="relative min-h-[86vh] flex items-center overflow-hidden py-12 sm:py-20">
      
      <!-- Architectural Hairline Grid -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_45%,#000_55%,transparent_100%)] pointer-events-none"></div>

      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <!-- Right Column (RTL Primary Editorial Copy) -->
          <div class="lg:col-span-7 text-center lg:text-start space-y-6">
            
            <!-- Subtle Availability Pill -->
            <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full ag-glass-pill text-xs font-semibold text-slate-300">
              <span class="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]"></span>
              <span>آماده همکاری در پروژه‌ها و موقعیت‌های شغلی</span>
            </div>

            <!-- Display Heading -->
            <div class="space-y-2.5">
              <p class="text-base sm:text-lg font-medium text-slate-400">
                سلام، من <span class="text-white font-bold">ایلیا پورزنجانی</span> هستم
              </p>
              <h1 class="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.15] text-white">
                توسعه‌دهنده
                <span class="text-gradient-cosmic">فرانت‌اند</span>
              </h1>
              <p class="font-mono text-xs sm:text-sm text-sky-400/80 tracking-wide pt-1" dir="ltr">
                Front-End Developer &bull; Vue.js &bull; Responsive Web Architecture
              </p>
            </div>

            <!-- Concise Value Statement -->
            <p class="text-sm sm:text-base md:text-lg text-slate-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              خلق رابط‌های کاربری چشم‌نواز، واکنش‌گرا و پرسرعت با تمرکز بر معماری تمیز کد، انیمیشن‌های دقیق و جزئیات تجربه کاربری.
            </p>

            <!-- Minimal Terminal Typewriter Line -->
            <div class="flex justify-center lg:justify-start">
              <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm font-medium text-slate-200 max-w-full">
                <Terminal class="w-4 h-4 text-sky-400 shrink-0" />
                <span class="truncate">{{ currentTypedText }}</span>
                <span class="w-1.5 h-4 bg-sky-400 rounded-sm inline-block animate-cursor shrink-0"></span>
              </div>
            </div>

            <!-- CTA Actions -->
            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a 
                href="#projects" 
                class="group px-7 py-3.5 rounded-2xl ag-btn-primary text-white font-bold text-sm hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2.5"
              >
                <span>مشاهده نمونه‌کارها</span>
                <ArrowDown class="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
              </a>

              <a 
                href="#about" 
                class="px-7 py-3.5 rounded-2xl ag-glass ag-glass-interactive text-slate-100 font-bold text-sm hover:-translate-y-0.5 active:translate-y-0"
              >
                درباره من و رزومه
              </a>
            </div>
          </div>

          <!-- Left Column (Interactive 3D Tilted Developer Inspector Card) -->
          <div class="lg:col-span-5">
            <div
              @mousemove="handleTiltMove($event, 7)"
              @mouseleave="handleTiltLeave"
              class="card-spotlight card-tilt rounded-3xl ag-glass-strong overflow-hidden border border-white/[0.1]"
            >
              <!-- Inspector Header with Interactive Mode Tabs -->
              <div class="px-4 py-3 bg-white/[0.03] border-b border-white/[0.07] flex items-center justify-between gap-3">
                <div class="flex items-center gap-2 text-xs font-mono text-slate-300" dir="ltr">
                  <Code2 class="w-3.5 h-3.5 text-sky-400" />
                  <span>iliya.profile.ts</span>
                </div>

                <div class="inline-flex items-center p-0.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-bold">
                  <button
                    type="button"
                    @click="heroTab = 'specs'"
                    :class="[
                      heroTab === 'specs' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-slate-200',
                      'px-2.5 py-1 rounded-md transition cursor-pointer'
                    ]"
                  >
                    مشخصات
                  </button>
                  <button
                    type="button"
                    @click="heroTab = 'craft'"
                    :class="[
                      heroTab === 'craft' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-slate-200',
                      'px-2.5 py-1 rounded-md transition cursor-pointer'
                    ]"
                  >
                    تمرکز فنی
                  </button>
                </div>
              </div>

              <!-- Inspector Body -->
              <div class="p-5 sm:p-6 min-h-[250px] flex flex-col justify-between">
                <div v-if="heroTab === 'specs'" dir="ltr" class="text-left font-mono text-xs sm:text-[13px] leading-7 text-slate-300 select-text">
                  <div><span class="text-indigo-400">const</span> <span class="text-sky-300">developer</span> = &#123;</div>
                  <div class="pl-4"><span class="text-slate-400">name:</span> <span class="text-emerald-300">'Iliya Pourzanjani'</span>,</div>
                  <div class="pl-4"><span class="text-slate-400">role:</span> <span class="text-emerald-300">'Front-End Developer'</span>,</div>
                  <div class="pl-4"><span class="text-slate-400">location:</span> <span class="text-emerald-300">'Gorgan, Iran'</span>,</div>
                  <div class="pl-4">
                    <span class="text-slate-400">stack:</span> [
                    <span class="text-amber-200">'Vue 3'</span>,
                    <span class="text-amber-200">'Tailwind'</span>,
                    <span class="text-amber-200">'ES6+'</span>,
                    <span class="text-amber-200">'Three.js'</span>
                    ],
                  </div>
                  <div class="pl-4"><span class="text-slate-400">available:</span> <span class="text-sky-400">true</span></div>
                  <div>&#125;;</div>
                </div>

                <div v-else class="space-y-3.5 text-start">
                  <div class="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-3">
                    <Layers class="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div class="text-xs font-bold text-white">معماری کامپوننت‌محور</div>
                      <div class="text-[11px] text-slate-400 mt-0.5">کدنویسی تمیز و ماژولار با Vue 3 Composition API</div>
                    </div>
                  </div>
                  <div class="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-3">
                    <Smartphone class="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <div class="text-xs font-bold text-white">طراحی واکنش‌گرا و دقیق</div>
                      <div class="text-[11px] text-slate-400 mt-0.5">هماهنگی کامل در تمام ابعاد موبایل، تبلت و دسکتاپ</div>
                    </div>
                  </div>
                  <div class="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-3">
                    <Cpu class="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <div>
                      <div class="text-xs font-bold text-white">عملکرد روان و گرافیک مدرن</div>
                      <div class="text-[11px] text-slate-400 mt-0.5">انیمیشن‌های ۶۰ فریم و بهینه‌سازی سرعت بارگذاری</div>
                    </div>
                  </div>
                </div>

                <!-- Subtle Capability Strip -->
                <div class="pt-4 mt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-slate-400" dir="ltr">
                  <span class="flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                    <span>Vue 3 + Laravel SPA</span>
                  </span>
                  <span>60fps WebGL</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Precision Engineering Pillars Strip (Replaces generic stat boxes) -->
        <div class="grid grid-cols-1 sm:grid-cols-3 mt-14 pt-8 border-t border-white/[0.07] gap-4">
          <div
            @mousemove="handleTiltMove($event, 5)"
            @mouseleave="handleTiltLeave"
            class="card-tilt overflow-hidden px-5 py-4 rounded-2xl ag-glass-soft ag-glass-interactive flex items-center gap-3.5"
          >
            <div class="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-300 shrink-0">
              <Code2 class="w-5 h-5" />
            </div>
            <div>
              <div class="text-sm font-black text-white">کدنویسی استاندارد</div>
              <div class="text-xs text-slate-400 mt-0.5">ساختار تمیز و قابل توسعه</div>
            </div>
          </div>

          <div
            @mousemove="handleTiltMove($event, 5)"
            @mouseleave="handleTiltLeave"
            class="card-tilt overflow-hidden px-5 py-4 rounded-2xl ag-glass-soft ag-glass-interactive flex items-center gap-3.5"
          >
            <div class="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/20 flex items-center justify-center text-indigo-300 shrink-0">
              <Smartphone class="w-5 h-5" />
            </div>
            <div>
              <div class="text-sm font-black text-white">۱۰۰٪ واکنش‌گرا</div>
              <div class="text-xs text-slate-400 mt-0.5">تست‌شده در تمام نمایشگرها</div>
            </div>
          </div>

          <div
            @mousemove="handleTiltMove($event, 5)"
            @mouseleave="handleTiltLeave"
            class="card-tilt overflow-hidden px-5 py-4 rounded-2xl ag-glass-soft ag-glass-interactive flex items-center gap-3.5"
          >
            <div class="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-400/20 flex items-center justify-center text-violet-300 shrink-0">
              <Zap class="w-5 h-5" />
            </div>
            <div>
              <div class="text-sm font-black text-white">سرعت و پرفورمنس</div>
              <div class="text-xs text-slate-400 mt-0.5">بارگذاری سبک و رندر سریع</div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- SECTION 2: ABOUT ME (درباره من) -->
    <section id="about" class="py-24 relative z-10 transition-colors">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        
        <!-- Editorial Section Header -->
        <div class="ag-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.07] pb-6">
          <div>
            <span class="font-mono text-xs text-sky-400/90 tracking-wider block mb-2">01 / درباره من</span>
            <h2 class="text-3xl sm:text-4xl font-black text-white">مرا بیشتر بشناس</h2>
          </div>
          <p class="text-xs sm:text-sm text-slate-400 max-w-md">
            معرفی کوتاه، مسیر حرفه‌ای و استانداردهایی که در توسعه رابط کاربری رعایت می‌کنم.
          </p>
        </div>

        <!-- Main Bento Glass Card -->
        <div class="ag-reveal rounded-3xl ag-glass p-6 sm:p-10 lg:p-12 transition-all duration-500">
          <div class="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
            
            <!-- User Portrait with Frosted Cosmic Glass Frame -->
            <div class="relative shrink-0 group">
              <div class="absolute -inset-3 rounded-[34px] bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-violet-500/20 blur-xl opacity-60 group-hover:opacity-95 transition-opacity duration-500"></div>
              <div
                @mousemove="handleTiltMove($event, 7)"
                @mouseleave="handleTiltLeave"
                class="card-tilt relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden p-1.5 ag-glass shadow-2xl"
              >
                <img 
                  :src="profileImage" 
                  alt="ایلیا پورزنجانی" 
                  class="w-full h-full object-cover rounded-[20px]"
                />
              </div>

              <!-- Crisp Minimal Floating Badge (Lucide Icon, no emoji) -->
              <div class="absolute -bottom-3.5 -right-3.5 px-4 py-2 rounded-2xl ag-glass-strong text-white text-xs font-bold flex items-center gap-2 border border-sky-400/25 shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
                <Code2 class="w-4 h-4 text-sky-400" />
                <span>توسعه‌دهنده فرانت‌اند</span>
              </div>
            </div>

            <!-- Content Area -->
            <div class="flex-1 space-y-6 text-center lg:text-start">
              <div>
                <h3 class="text-2xl sm:text-4xl font-black text-white mb-2">
                  سلام من <span class="text-gradient-cosmic">ایلیا پورزنجانی</span> هستم
                </h3>
                <p class="font-mono text-xs sm:text-sm font-semibold text-slate-400">
                  Front-End Web Developer &bull; ساکن گرگان
                </p>
              </div>

              <!-- Bio matching User's exact text -->
              <p class="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
                توسعه‌دهنده فرانت‌اند با تجربه در اجرای پروژه‌های تمرینی و شخصی در زمینه طراحی رابط کاربری واکنش‌گرا (Responsive). علاقه‌مند به توسعه نرم‌افزارهای کاربردی تحت وب، دارای روحیه یادگیری سریع، توانایی حل مسئله و همکاری تیمی، آماده برای ورود به دنیای حرفه‌ای و رشد مستمر در حوزه برنامه‌نویسی وب.
              </p>

              <!-- Meta Fields Glass Grid -->
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-6 border-t border-white/[0.08] text-xs sm:text-sm">
                <div class="p-4 rounded-2xl ag-glass-soft ag-glass-interactive">
                  <span class="text-slate-400 text-xs block mb-1">اسم</span>
                  <strong class="text-white font-extrabold text-sm sm:text-base">ایلیا</strong>
                </div>

                <div class="p-4 rounded-2xl ag-glass-soft ag-glass-interactive">
                  <span class="text-slate-400 text-xs block mb-1">فامیلی</span>
                  <strong class="text-white font-extrabold text-sm sm:text-base">پورزنجانی</strong>
                </div>

                <div class="p-4 rounded-2xl ag-glass-soft ag-glass-interactive col-span-2 sm:col-span-1">
                  <span class="text-slate-400 text-xs block mb-1">ساکن</span>
                  <strong class="text-white font-extrabold text-sm sm:text-base">گرگان، ایران</strong>
                </div>
              </div>

              <!-- Button -->
              <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a 
                  href="#contact" 
                  class="px-7 py-3 rounded-2xl ag-btn-primary text-white font-bold text-xs sm:text-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 inline-flex items-center gap-2"
                >
                  <span>ارتباط با من</span>
                  <ArrowUpRight class="w-4 h-4" />
                </a>
              </div>

            </div>

          </div>
        </div>

        <!-- Core Engineering Principles (Lucide Icons) -->
        <div class="ag-reveal pt-4">
          <div class="flex items-center justify-between mb-7">
            <div>
              <span class="font-mono text-xs text-sky-400/90 block mb-1">Engineering Standards</span>
              <h3 class="text-xl sm:text-2xl font-black text-white">اصول کاری من در توسعه وب</h3>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div 
              v-for="(principle, prIdx) in principlesList" 
              :key="prIdx"
              @mousemove="handleTiltMove($event, 8)"
              @mouseleave="handleTiltLeave"
              class="card-spotlight card-tilt p-6 rounded-3xl ag-glass-soft ag-glass-interactive relative"
            >
              <div class="w-11 h-11 rounded-2xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center mb-4 text-sky-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <component :is="principle.icon" class="w-5 h-5" />
              </div>
              <h4 class="text-base font-black text-white mb-2">{{ principle.title }}</h4>
              <p class="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                {{ principle.description }}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- SECTION 3: RESUME & SKILLS (رزومه و مهارت‌ها) -->
    <section id="resume" class="py-24 relative z-10 transition-colors">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        <!-- Editorial Section Header -->
        <div class="ag-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.07] pb-6">
          <div>
            <span class="font-mono text-xs text-sky-400/90 tracking-wider block mb-2">02 / رزومه و مهارت‌ها</span>
            <h2 class="text-3xl sm:text-4xl font-black text-white">خلاصه ای از رزومه من</h2>
          </div>
          <p class="text-xs sm:text-sm text-slate-400 max-w-md">
            سطح تسلط بر مهارت‌های فنی، فریم‌ورک‌ها و مسیر یادگیری مستمر در توسعه وب.
          </p>
        </div>

        <div class="ag-reveal rounded-3xl ag-glass p-6 sm:p-10 lg:p-12 space-y-14">
          
          <!-- Category Title -->
          <div class="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
            <h3 class="text-xl sm:text-2xl font-black text-white flex items-center gap-3">
              <span class="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-300 flex items-center justify-center">
                <Cpu class="w-4 h-4" />
              </span>
              <span>مهارت من (My Skills)</span>
            </h3>
            <span class="font-mono text-[11px] font-bold ag-glass-pill text-sky-300 px-3.5 py-1.5 rounded-full">
              Front-End Stack
            </span>
          </div>

          <!-- Qualitative Precision Skill Tiles -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <div 
              v-for="(skill, sIdx) in skillsList" 
              :key="sIdx"
              class="group space-y-3 p-4 rounded-2xl ag-glass-soft ag-glass-interactive"
            >
              <div class="flex justify-between items-center text-sm font-bold">
                <span class="text-slate-100 flex items-center gap-2.5 font-mono text-xs sm:text-sm" dir="ltr">
                  <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  {{ skill.name }}
                </span>
                <span 
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all border"
                  :class="{
                    'bg-sky-400/10 border-sky-400/30 text-sky-300': skill.level === 'حرفه‌ای',
                    'bg-indigo-400/10 border-indigo-400/30 text-indigo-300': skill.level === 'مسلط',
                    'bg-violet-400/10 border-violet-400/30 text-violet-300': skill.level === 'متوسط',
                    'bg-white/5 border-white/15 text-slate-300': skill.level === 'مبتدی'
                  }"
                >
                  {{ skill.level }}
                </span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                <div 
                  class="h-full rounded-full transition-all duration-1000 ease-out group-hover:brightness-110"
                  :class="{
                    'bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400': skill.level === 'حرفه‌ای',
                    'bg-gradient-to-r from-indigo-400 to-sky-400': skill.level === 'مسلط',
                    'bg-gradient-to-r from-violet-400 to-indigo-400': skill.level === 'متوسط',
                    'bg-slate-500': skill.level === 'مبتدی'
                  }"
                  :style="{ width: skill.percent + '%' }"
                ></div>
              </div>
            </div>
          </div>

          <!-- Extra Skills Tags -->
          <div class="pt-8 border-t border-white/[0.08]">
            <h4 class="text-xs font-bold text-slate-400 mb-4">
              ابزارها و قابلیت‌های تکمیلی
            </h4>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tool in extraSkills" 
                :key="tool" 
                class="px-3.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] font-mono text-xs font-semibold text-slate-300 hover:border-sky-400/35 hover:text-white transition-all duration-200 cursor-default"
              >
                {{ tool }}
              </span>
            </div>
          </div>

          <!-- Career & Learning Journey Timeline -->
          <div class="pt-10 border-t border-white/[0.08]">
            <div class="mb-8 flex items-center justify-between">
              <div>
                <span class="font-mono text-xs text-sky-400/90 mb-1 block">Growth Trajectory</span>
                <h3 class="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                  <Layers class="w-5 h-5 text-sky-400" />
                  <span>تایم‌لاین یادگیری و تجربه</span>
                </h3>
              </div>
            </div>

            <div class="relative pr-4 sm:pr-8 border-r border-white/10 space-y-6">
              <div 
                v-for="(stage, stIdx) in careerTimeline" 
                :key="stIdx"
                class="relative group"
              >
                <!-- Crisp Node -->
                <div class="absolute -right-[21px] sm:-right-[37px] top-5 w-3.5 h-3.5 rounded-full bg-[#070B14] border-2 border-sky-400/80 group-hover:border-sky-300 group-hover:scale-125 transition-all flex items-center justify-center">
                  <div class="w-1.5 h-1.5 rounded-full bg-sky-400"></div>
                </div>

                <!-- Timeline Glass Card -->
                <div class="p-5 sm:p-6 rounded-2xl ag-glass-soft ag-glass-interactive">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h4 class="text-base sm:text-lg font-black text-white group-hover:text-sky-300 transition-colors">
                      {{ stage.title }}
                    </h4>
                    <span class="text-[11px] font-bold px-3 py-1 rounded-full ag-glass-pill text-sky-300 w-fit">
                      {{ stage.period }}
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-300/90 leading-relaxed font-normal mb-3.5">
                    {{ stage.description }}
                  </p>
                  <div class="flex flex-wrap gap-1.5">
                    <span 
                      v-for="(tech, tcIdx) in stage.badges" 
                      :key="tcIdx"
                      class="font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>

    <!-- SECTION 4: PORTFOLIO & PROJECTS (نمونه کارها) -->
    <section id="projects" class="py-24 relative z-10 transition-colors">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        
        <!-- Editorial Header + Inline Segmented Filter -->
        <div class="ag-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.07] pb-6">
          <div>
            <span class="font-mono text-xs text-sky-400/90 tracking-wider block mb-2">03 / نمونه‌کارها</span>
            <h2 class="text-3xl sm:text-4xl font-black text-white mb-2">پروژه‌های من</h2>
            <p class="text-slate-400 text-xs sm:text-sm max-w-lg">
              مجموعه‌ای از پروژه‌های کاربردی و رابط‌های وب. برای مشاهده جزئیات و پیش‌نمایش زنده روی هر کارت کلیک کنید.
            </p>
          </div>

          <div class="inline-flex items-center gap-1 p-1 rounded-2xl ag-glass flex-wrap w-fit">
            <button 
              v-for="cat in projectCategories" 
              :key="cat.id"
              @click="selectedCategory = cat.id"
              :class="[
                selectedCategory === cat.id 
                  ? 'bg-white/15 text-white font-bold border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]' 
                  : 'text-slate-400 border border-transparent hover:text-white hover:bg-white/[0.05]',
                'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer'
              ]"
            >
              {{ cat.name }}
            </button>
          </div>
        </div>

        <!-- Projects Precision Grid (No macOS traffic-light cliché) -->
        <div class="ag-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(proj, pIdx) in filteredMiniProjects" 
            :key="proj.id || pIdx"
            @click="openProjectModal(proj)"
            @mousemove="handleTiltMove($event, 8)"
            @mouseleave="handleTiltLeave"
            class="card-spotlight card-tilt group cursor-pointer rounded-3xl ag-glass ag-glass-interactive flex flex-col overflow-hidden relative"
          >
            <!-- Card Visual Preview -->
            <div class="h-52 relative flex flex-col justify-between overflow-hidden bg-[#070B14] border-b border-white/[0.06]">
              <!-- Real Screenshot -->
              <img
                v-if="proj.image"
                :src="proj.image"
                :alt="proj.title"
                class="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <!-- Architectural Dot-Grid Fallback when no screenshot is uploaded -->
              <div
                v-else
                class="absolute inset-0 bg-[radial-gradient(rgba(125,211,252,0.16)_1px,transparent_1px)] [background-size:18px_18px] flex items-center justify-center"
              >
                <div class="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform duration-300">
                  <FolderGit2 class="w-6 h-6" />
                </div>
              </div>

              <div class="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/35 to-black/20"></div>
              
              <!-- Top Row: Category + Index -->
              <div class="relative z-10 p-4 flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-slate-100 text-[11px] font-bold border border-white/15">
                  {{ proj.categoryLabel }}
                </span>
                <span class="font-mono text-[11px] text-slate-300/80 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10">
                  #{{ String(pIdx + 1).padStart(2, '0') }}
                </span>
              </div>

              <!-- Bottom Row: Crisp Online Indicator + Action Hint -->
              <div class="relative z-10 p-4 flex items-center justify-between text-xs font-bold">
                <span class="inline-flex items-center gap-1.5 bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 text-slate-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span class="text-[11px]">آنلاین</span>
                </span>
                <span class="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250 bg-sky-500/20 border border-sky-400/35 text-sky-100 px-3 py-1 rounded-full backdrop-blur-md text-[11px] inline-flex items-center gap-1">
                  <span>جزئیات</span>
                  <ArrowLeft class="w-3 h-3" />
                </span>
              </div>
            </div>

            <!-- Card Body Content -->
            <div class="p-6 flex-1 flex flex-col justify-between space-y-4 z-10">
              <div>
                <h3 class="text-base sm:text-lg font-black text-white group-hover:text-sky-300 transition-colors mb-2">
                  {{ proj.title }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                  {{ proj.shortDesc }}
                </p>
              </div>

              <!-- Tags and Footer Callout -->
              <div class="space-y-4 pt-2">
                <div class="flex flex-wrap gap-1.5">
                  <span 
                    v-for="(tag, tIdx) in proj.tags" 
                    :key="tIdx" 
                    class="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-slate-300"
                  >
                    {{ tag }}
                  </span>
                </div>

                <div class="flex items-center justify-between pt-3 border-t border-white/[0.07] text-xs font-bold text-slate-300 group-hover:text-sky-300 transition-colors">
                  <span>مشاهده مشخصات و لینک زنده</span>
                  <span class="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 bg-white/[0.05] border border-white/10 text-slate-300 group-hover:bg-sky-400 group-hover:border-sky-400 group-hover:text-slate-950">
                    <ArrowUpRight class="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- SECTION 5: CONTACT (راه‌های ارتباط با من) -->
    <section id="contact" class="py-24 relative z-10 transition-colors">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div class="ag-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.07] pb-6">
          <div>
            <span class="font-mono text-xs text-sky-400/90 tracking-wider block mb-2">04 / ارتباط</span>
            <h2 class="text-3xl sm:text-4xl font-black text-white">راه‌های ارتباط با من</h2>
          </div>
          <p class="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
            خوشحال می‌شوم برای پروژه‌های جدید، موقعیت‌های همکاری و مشاوره‌های فنی با من در ارتباط باشید.
          </p>
        </div>

        <!-- Contact Bento Grid -->
        <div class="ag-reveal grid grid-cols-1 md:grid-cols-2 gap-5">
          
          <!-- Location Card -->
          <div 
            @mousemove="handleTiltMove($event, 7)"
            @mouseleave="handleTiltLeave"
            class="card-spotlight card-tilt p-6 sm:p-7 rounded-3xl ag-glass ag-glass-interactive flex items-center gap-5"
          >
            <div class="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center shrink-0 text-sky-300">
              <MapPin class="w-7 h-7" />
            </div>
            <div>
              <span class="text-xs font-bold text-slate-400 block mb-1">موقعیت مکانی</span>
              <strong class="text-lg sm:text-xl text-white font-black block mb-1">گرگان، ایران</strong>
              <p class="text-xs sm:text-sm text-slate-400">آماده همکاری حضوری و ریموت (Remote)</p>
            </div>
          </div>

          <!-- Official Telegram Profile (@TheOgDAWG) -->
          <a 
            href="https://t.me/TheOgDAWG" 
            target="_blank" 
            rel="noopener noreferrer"
            @mousemove="handleTiltMove($event, 7)"
            @mouseleave="handleTiltLeave"
            class="card-spotlight card-tilt group p-6 sm:p-7 rounded-3xl ag-glass ag-glass-interactive flex items-center gap-5"
          >
            <div class="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-400/20 group-hover:bg-sky-400 group-hover:border-sky-400 flex items-center justify-center shrink-0 transition-all duration-300 text-sky-300 group-hover:text-slate-950">
              <svg class="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="text-xs font-bold text-slate-400">پیام‌رسان تلگرام</span>
                <button
                  type="button"
                  @click.prevent.stop="copyToClipboard('@TheOgDAWG', 'آیدی تلگرام با موفقیت کپی شد!', 'telegram')"
                  class="px-3 py-1 rounded-xl ag-glass-pill hover:bg-sky-400/20 hover:border-sky-400/40 text-slate-200 text-[11px] font-bold transition-all duration-200 active:scale-95 cursor-pointer inline-flex items-center gap-1.5"
                  title="کپی آیدی تلگرام"
                >
                  <Check v-if="copiedKey === 'telegram'" class="w-3 h-3 text-emerald-400" />
                  <Copy v-else class="w-3 h-3 text-sky-400" />
                  <span>{{ copiedKey === 'telegram' ? 'کپی شد' : 'کپی' }}</span>
                </button>
              </div>
              <strong class="text-lg sm:text-xl text-white group-hover:text-sky-300 font-black font-mono block mb-1 truncate transition-colors" dir="ltr">
                @TheOgDAWG
              </strong>
              <span class="text-xs text-slate-400 group-hover:text-sky-300 inline-flex items-center gap-1 font-semibold transition-colors">
                <span>ارسال مستقیم پیام در تلگرام</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

          <!-- Direct Email Address -->
          <a 
            href="mailto:iliya.pourzanjani6@gmail.com" 
            @mousemove="handleTiltMove($event, 7)"
            @mouseleave="handleTiltLeave"
            class="card-spotlight card-tilt group p-6 sm:p-7 rounded-3xl ag-glass ag-glass-interactive flex items-center gap-5"
          >
            <div class="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-400/20 group-hover:bg-sky-400 group-hover:border-sky-400 flex items-center justify-center shrink-0 transition-all duration-300 text-sky-300 group-hover:text-slate-950">
              <Mail class="w-7 h-7" />
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="text-xs font-bold text-slate-400">آدرس ایمیل مستقیم</span>
                <button
                  type="button"
                  @click.prevent.stop="copyToClipboard('iliya.pourzanjani6@gmail.com', 'آدرس ایمیل با موفقیت کپی شد!', 'email')"
                  class="px-3 py-1 rounded-xl ag-glass-pill hover:bg-sky-400/20 hover:border-sky-400/40 text-slate-200 text-[11px] font-bold transition-all duration-200 active:scale-95 cursor-pointer inline-flex items-center gap-1.5"
                  title="کپی آدرس ایمیل"
                >
                  <Check v-if="copiedKey === 'email'" class="w-3 h-3 text-emerald-400" />
                  <Copy v-else class="w-3 h-3 text-sky-400" />
                  <span>{{ copiedKey === 'email' ? 'کپی شد' : 'کپی' }}</span>
                </button>
              </div>
              <strong class="text-sm sm:text-base text-white group-hover:text-sky-300 font-bold font-mono block mb-1 truncate transition-colors" dir="ltr">
                iliya.pourzanjani6@gmail.com
              </strong>
              <span class="text-xs text-slate-400 group-hover:text-sky-300 inline-flex items-center gap-1 font-semibold transition-colors">
                <span>ارسال ایمیل مستقیم</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

          <!-- Dedicated GitHub Profile Card -->
          <a 
            href="https://github.com/iliyaPour" 
            target="_blank" 
            rel="noopener noreferrer"
            @mousemove="handleTiltMove($event, 7)"
            @mouseleave="handleTiltLeave"
            class="card-spotlight card-tilt group p-6 sm:p-7 rounded-3xl ag-glass ag-glass-interactive flex items-center gap-5"
          >
            <div class="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-400/20 group-hover:bg-sky-400 group-hover:border-sky-400 flex items-center justify-center shrink-0 transition-all duration-300 text-sky-300 group-hover:text-slate-950">
              <svg class="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </div>
            <div class="flex-1 min-w-0">
              <span class="text-xs font-bold text-slate-400 block mb-1">ریپازیتوری‌های تخصصی</span>
              <strong class="text-lg sm:text-xl text-white group-hover:text-sky-300 font-black font-mono block mb-1 truncate transition-colors" dir="ltr">
                github.com/iliyaPour
              </strong>
              <span class="text-xs text-slate-400 group-hover:text-sky-300 inline-flex items-center gap-1 font-semibold transition-colors">
                <span>مشاهده سورس‌کدها و پروژه‌ها</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

        </div>

      </div>
    </section>

    <!-- Toast Notification for Copy to Clipboard -->
    <transition
      enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-4 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="copyToast.show"
        class="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl ag-glass-strong border border-sky-400/35 text-sky-100 text-xs font-bold shadow-[0_12px_35px_rgba(0,0,0,0.65)]"
      >
        <Check class="w-4 h-4 text-emerald-400" />
        <span>{{ copyToast.message }}</span>
      </div>
    </transition>

    <!-- Floating Back to Top Glass Button -->
    <transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-6 scale-75"
    >
      <button
        v-if="isScrolled"
        @click="scrollToTop"
        class="fixed bottom-20 right-6 sm:bottom-24 sm:right-8 z-50 w-11 h-11 rounded-2xl ag-glass-strong border border-white/15 hover:border-sky-400/50 text-sky-300 hover:text-white shadow-[0_12px_30px_rgba(0,0,0,0.6)] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer no-print"
        title="بازگشت به ابتدای صفحه"
        aria-label="بازگشت به بالا"
      >
        <ArrowUp class="w-4 h-4" />
      </button>
    </transition>

    <!-- MINIMAL ARCHITECTURAL FOOTER -->
    <footer class="no-print py-8 border-t border-white/[0.07] text-xs text-slate-400 relative z-10 bg-white/[0.01] backdrop-blur-md">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="font-medium text-slate-500">
          طراحی و پیاده‌سازی با <span class="font-mono text-slate-400">Vue 3 &bull; Three.js &bull; Tailwind CSS &bull; Laravel</span>
        </div>
        <div class="flex items-center gap-4 text-slate-400">
          <a href="#home" class="hover:text-white transition-colors">خانه</a>
          <a href="#projects" class="hover:text-white transition-colors">نمونه‌کارها</a>
          <a href="#contact" class="hover:text-white transition-colors">تماس</a>
        </div>
      </div>
    </footer>

    <!-- INTERACTIVE PROJECT DETAILS MODAL -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="activeModalProject" 
        class="fixed inset-0 z-50 bg-[#03050A]/80 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 overflow-hidden"
        @click.self="activeModalProject = null"
      >
        <div class="ag-glass-strong w-full max-w-2xl max-h-[92vh] sm:max-h-[88vh] rounded-3xl overflow-hidden flex flex-col transform transition-all duration-300 scale-100">
          
          <!-- Minimal Sticky Header -->
          <div class="shrink-0 px-4 sm:px-6 py-3.5 bg-white/[0.03] border-b border-white/[0.08] flex items-center justify-between gap-3 z-10">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/25 text-sky-300 text-[11px] font-bold shrink-0">
                {{ activeModalProject.categoryLabel }}
              </span>
              <span class="text-xs text-slate-300 font-bold truncate">
                {{ activeModalProject.title }}
              </span>
            </div>

            <button 
              @click="activeModalProject = null" 
              class="w-8 h-8 rounded-xl ag-glass-pill hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
              title="بستن پنجره"
              aria-label="بستن"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Scrollable Body Content -->
          <div class="flex-1 overflow-y-auto overscroll-contain">
            
            <!-- Modal Banner -->
            <div class="p-5 sm:p-7 text-white relative overflow-hidden bg-gradient-to-br from-sky-500/12 via-indigo-500/10 to-transparent border-b border-white/[0.07]">
              <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 class="text-xl sm:text-2xl lg:text-3xl font-black text-white">{{ activeModalProject.title }}</h3>
                </div>
                <div v-if="activeModalProject.hostedUrl" class="shrink-0">
                  <a 
                    :href="activeModalProject.hostedUrl" 
                    target="_blank" 
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl ag-btn-primary text-white font-bold text-xs transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <span>مشاهده سایت زنده</span>
                    <ExternalLink class="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <!-- Project Website Screenshot Preview -->
            <div v-if="activeModalProject.image" class="px-4 sm:px-7 pt-5">
              <div class="rounded-2xl overflow-hidden ag-glass-soft relative">
                <div class="px-3.5 py-2 bg-white/[0.03] border-b border-white/[0.07] flex items-center justify-between">
                  <span class="text-[11px] font-bold text-slate-300 flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>پیش‌نمایش وب‌سایت</span>
                  </span>
                  <a
                    :href="activeModalProject.image"
                    target="_blank"
                    class="text-[11px] text-sky-300 hover:text-sky-200 transition inline-flex items-center gap-1 font-semibold"
                  >
                    <span>تصویر کامل</span>
                    <ArrowUpRight class="w-3 h-3" />
                  </a>
                </div>
                <img
                  :src="activeModalProject.image"
                  :alt="activeModalProject.title"
                  class="w-full max-h-[220px] sm:max-h-[340px] object-cover object-top"
                />
              </div>
            </div>

            <!-- Modal Text Content -->
            <div class="p-5 sm:p-7 space-y-6">
              
              <!-- Description -->
              <div>
                <h4 class="text-xs font-bold text-slate-400 mb-2">توضیحات و اهداف پروژه</h4>
                <p class="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
                  {{ activeModalProject.fullDesc }}
                </p>
              </div>

              <!-- Key Features -->
              <div v-if="activeModalProject.features && activeModalProject.features.length">
                <h4 class="text-xs font-bold text-slate-400 mb-2.5">امکانات کلیدی پیاده‌سازی شده</h4>
                <ul class="space-y-2 text-xs sm:text-sm text-slate-300">
                  <li v-for="(feat, fIdx) in activeModalProject.features" :key="fIdx" class="flex items-start gap-2.5">
                    <Check class="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{{ feat }}</span>
                  </li>
                </ul>
              </div>

              <!-- Tags -->
              <div>
                <h4 class="text-xs font-bold text-slate-400 mb-2.5">تکنولوژی‌ها و ابزارها</h4>
                <div class="flex flex-wrap gap-1.5 sm:gap-2">
                  <span 
                    v-for="(tech, tIdx) in activeModalProject.tags" 
                    :key="tIdx" 
                    class="font-mono px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-200 text-[11px] font-semibold"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>

            </div>

          </div>

          <!-- Sticky Glass Action Footer -->
          <div class="shrink-0 px-4 sm:px-7 py-3.5 border-t border-white/[0.08] bg-white/[0.025] backdrop-blur-xl flex items-center justify-between gap-2.5 z-10">
            <a 
              v-if="activeModalProject.hostedUrl" 
              :href="activeModalProject.hostedUrl" 
              target="_blank" 
              class="flex-1 sm:flex-initial px-5 sm:px-6 py-2.5 rounded-xl ag-btn-primary text-white font-bold text-xs sm:text-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>مشاهده آنلاین در هاست</span>
              <ExternalLink class="w-4 h-4" />
            </a>

            <div class="flex items-center gap-2">
              <a 
                v-if="activeModalProject.githubUrl" 
                :href="activeModalProject.githubUrl" 
                target="_blank" 
                class="px-3.5 sm:px-4 py-2.5 rounded-xl ag-glass-pill hover:bg-white/10 text-slate-200 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FolderGit2 class="w-3.5 h-3.5 text-sky-300" />
                <span class="hidden sm:inline">سورس گیت‌هاب</span>
              </a>

              <button 
                @click="activeModalProject = null" 
                class="px-4 py-2.5 rounded-xl ag-glass-pill hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs transition cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>

        </div>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed, defineAsyncComponent, onMounted, onUnmounted } from 'vue';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  Smartphone,
  Terminal,
  Users,
  X,
  Zap,
} from 'lucide-vue-next';
import { useTilt3D } from '../composables/useTilt3D';

const AntigravityScene3D = defineAsyncComponent(() => import('./AntigravityScene3D.vue'));
const { handleTiltMove, handleTiltLeave } = useTilt3D({ maxTilt: 8, liftY: -6, scale: 1.02 });

const profileImage = '/images/iliya.jpg';
const locale = ref('fa');
const heroTab = ref('specs');
const isScrolled = ref(false);
const scrollProgress = ref(0);
const isMobileMenuOpen = ref(false);
const activeSection = ref('home');
const selectedCategory = ref('all');
const activeModalProject = ref(null);
const copiedKey = ref(null);
let revealObserver = null;

// FEATURE 1: Typewriter Effect
const currentTypedText = ref('');
const typewriterPhrases = [
  'متخصص Vue.js و ساخت کامپوننت‌های مدرن',
  'طراح رابط‌های کاربری واکنش‌گرا و تجربه کاربری تمیز',
  'توسعه‌دهنده فرانت‌اند با تمرکز بر پرفورمنس و سرعت',
  'مسلط به جاوااسکریپت مدرن، Tailwind CSS و API',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typewriterTimeout = null;

const tickTypewriter = () => {
  const currentPhrase = typewriterPhrases[phraseIndex];

  if (!isDeleting) {
    currentTypedText.value = currentPhrase.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      typewriterTimeout = setTimeout(tickTypewriter, 2200);
      return;
    }
    typewriterTimeout = setTimeout(tickTypewriter, 80);
  } else {
    currentTypedText.value = currentPhrase.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typewriterPhrases.length;
      typewriterTimeout = setTimeout(tickTypewriter, 400);
      return;
    }
    typewriterTimeout = setTimeout(tickTypewriter, 40);
  }
};

// Core Engineering Principles List (Lucide Components)
const principlesList = [
  {
    icon: Zap,
    title: 'سرعت و پرفورمنس',
    description: 'بهینه‌سازی حجم فایل‌ها و زمان رندر بدون هیچ‌گونه افت فریم یا تاخیر در لود.',
  },
  {
    icon: Smartphone,
    title: 'طراحی اول-موبایل',
    description: 'واکنش‌گرایی ۱۰۰٪ و تست پیکسلی در تمام ابعاد گوشی‌های هوشمند، تبلت و دسکتاپ.',
  },
  {
    icon: Code2,
    title: 'کدنویسی تمیز',
    description: 'رعایت اصول Clean Code، ساختار استاندارد کامپوننت‌ها و قابلیت نگهداری بالا.',
  },
  {
    icon: Users,
    title: 'چابکی و کار تیمی',
    description: 'انعطاف‌پذیری بالا، روحیه یادگیری مداوم و مسئولیت‌پذیری در تحویل به موقع پروژه‌ها.',
  },
];

// FEATURE 6: Career & Learning Journey Timeline
const careerTimeline = [
  {
    period: 'شروع مسیر • پایه‌ریزی',
    title: 'مبانی و استانداردهای طراحی وب مدرن',
    description: 'تسلط عمیق بر HTML5 معنایی، مفاهیم پیشرفته CSS3، فلکس‌باکس، سی‌اس‌اس گرید و اصول پیاده‌سازی صفحات کاملاً واکنش‌گرا.',
    badges: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox & Grid'],
  },
  {
    period: 'گسترش تخصص • برنامه‌نویسی عمیق',
    title: 'جاوااسکریپت نوین و ارتباط با سرور',
    description: 'تسلط بر استاندارد ES6+، برنامه‌نویسی ناهمگام (Async/Await)، ارسال و دریافت داده از RESTful APIها و کار حرفه‌ای با Git & GitHub.',
    badges: ['JavaScript (ES6+)', 'REST APIs & Fetch', 'Git / GitHub', 'DOM Manipulation'],
  },
  {
    period: 'معماری اپلیکیشن • فریم‌ورک‌های روز',
    title: 'اکوسیستم Vue.js 3 و فریم‌ورک‌های طراحی',
    description: 'طراحی و پیاده‌سازی وب‌اپلیکیشن‌های تک‌صفحه‌ای (SPA) با Composition API، استایل‌نویسی پرسرعت با Tailwind CSS و بیلد با Vite.',
    badges: ['Vue 3 (Composition API)', 'Tailwind CSS', 'Vite', 'State Management'],
  },
  {
    period: 'وضعیت کنونی • آماده همکاری',
    title: 'آماده ورود به موقعیت‌های شغلی و چالش‌های تیمی',
    description: 'توسعه مینی‌پروژه‌های تعاملی، تمرکز بر بهینه‌سازی تجربه کاربری (UX) و مشتاق به پیوستن به تیم‌های فنی جهت رشد مستمر.',
    badges: ['Clean Code', 'Problem Solving', 'Available for Hire'],
  },
];

// Navigation Links
const navLinks = [
  { name: { fa: 'خانه', en: 'Home' }, href: '#home' },
  { name: { fa: 'درباره من', en: 'About Me' }, href: '#about' },
  { name: { fa: 'رزومه', en: 'Resume' }, href: '#resume' },
  { name: { fa: 'نمونه کار ها', en: 'Portfolio' }, href: '#projects' },
  { name: { fa: 'تماس با من', en: 'Contact' }, href: '#contact' },
];

// Skills matching exact user's resume with qualitative levels
const skillsList = [
  { name: 'HTML / CSS', level: 'حرفه‌ای', percent: 95 },
  { name: 'JavaScript (ES6+)', level: 'حرفه‌ای', percent: 90 },
  { name: 'Bootstrap / Tailwind', level: 'حرفه‌ای', percent: 90 },
  { name: 'Vue.js / Angular', level: 'حرفه‌ای', percent: 88 },
  { name: 'Ajax / REST API', level: 'مسلط', percent: 82 },
  { name: 'SQL', level: 'مسلط', percent: 80 },
  { name: 'Jquery', level: 'مسلط', percent: 78 },
  { name: 'Photoshop', level: 'متوسط', percent: 70 },
];

const extraSkills = [
  'Git & GitHub',
  'Responsive Web Design',
  'RESTful APIs & Fetch',
  'Vite & Webpack',
  'Figma UI/UX',
  'Clean Code',
  'JSON & Data Handling',
  'Cross-Browser Testing',
];

// Categories for Projects
const projectCategories = [
  { id: 'all', name: 'همه پروژه‌ها' },
  { id: 'webapps', name: 'اپلیکیشن‌های وب' },
  { id: 'mini', name: 'مینی پروژه‌ها' },
  { id: 'js', name: 'پروژه‌های جاوااسکریپت' },
];

// 6 Mini Projects with mockUrls for Browser Frame (seeded fallback)
const miniProjects = ref([
  {
    id: 1,
    icon: '🛍️',
    title: 'فروشگاه آنلاین مینیمال (Mini E-Commerce)',
    category: 'webapps',
    categoryLabel: 'اپلیکیشن وب',
    mockUrl: 'https://iliya.dev/projects/mini-ecommerce',
    gradient: 'bg-gradient-to-br from-amber-600 via-orange-700 to-slate-900',
    shortDesc: 'فروشگاه محصولات مدرن با سبد خرید تعاملی، فیلتر دسته‌بندی و محاسبه لحظه‌ای فاکتور.',
    fullDesc: 'یک وب‌اپلیکیشن فروشگاهی کامل فرانت‌اند با طراحی واکنش‌گرا که به کاربر اجازه می‌دهد محصولات را جستجو کند، بر اساس دسته‌بندی فیلتر نماید، اقلام را به سبد خرید اضافه کرده و فاکتور نهایی را مشاهده کند.',
    features: [
      'سیستم مدیریت سبد خرید آنی و بدون نیاز به رفرش',
      'ذخیره خودکار وضعیت سبد در LocalStorage مرورگر',
      'فیلتر و جستجوی لحظه‌ای محصولات بر اساس نام و قیمت',
      'طراحی کاملاً واکنش‌گرا برای گوشی و دسکتاپ',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Responsive'],
    hostedUrl: 'https://example.com/iliya/mini-ecommerce',
    githubUrl: 'https://github.com/example/mini-ecommerce',
  },
  {
    id: 2,
    icon: '🌤️',
    title: 'سامانه وضعیت آب و هوا با API زنده',
    category: 'js',
    categoryLabel: 'جاوااسکریپت & API',
    mockUrl: 'https://iliya.dev/projects/weather-app',
    gradient: 'bg-gradient-to-br from-orange-600 via-amber-700 to-slate-900',
    shortDesc: 'دریافت آنلاین آب‌وهوای شهرهای جهان با ارتباط زنده OpenWeatherMap API.',
    fullDesc: 'اپلیکیشن هواشناسی تعاملی با مصرف مستقیم APIهای RESTful. وضعیت آب و هوا، رطوبت، سرعت باد، پیش‌بینی روزهای آینده و تغییر داینامیک پس‌زمینه با توجه به شرایط جوی شهر انتخابی پیاده‌سازی شده است.',
    features: [
      'ارسال درخواست‌های غیرهمزمان با Fetch / Async-Await',
      'تغییر خودکار پس‌زمینه و آیکون‌ها بر اساس وضعیت ابری، بارانی یا آفتابی',
      'نمایش سرعت باد، فشار هوا، دمای احساسی و رطوبت',
      'مدیریت خطاهای شبکه و نام شهرهای نامعتبر',
    ],
    tags: ['JavaScript', 'REST API', 'Fetch', 'Tailwind', 'GeoLocation'],
    hostedUrl: 'https://example.com/iliya/weather-app',
    githubUrl: 'https://github.com/example/weather-app',
  },
  {
    id: 3,
    icon: '📋',
    title: 'داشبورد مدیریت تسک‌ها (Task & Kanban)',
    category: 'webapps',
    categoryLabel: 'اپلیکیشن وب',
    mockUrl: 'https://iliya.dev/projects/kanban-tasks',
    gradient: 'bg-gradient-to-br from-amber-700 via-yellow-800 to-slate-950',
    shortDesc: 'تخته کانبان تعاملی برای سازماندهی وظایف روزانه با قابلیت Drag & Drop.',
    fullDesc: 'سیستم برنامه‌ریزی و مدیریت وظایف با تخته‌های انجام شده، در حال انجام و در صف انتظار. کاربران می‌توانند کارت‌های کاری را با ماوس جابجا کنند، اولویت‌بندی کرده و زمان تحویل مشخص کنند.',
    features: [
      'قابلیت Drag and Drop حرفه‌ای برای جابجایی وظایف بین ستون‌ها',
      'ذخیره‌سازی پایدار در حافظه کلاینت',
      'برچسب‌گذاری رنگی با برچسب فوریت و اهمیت',
      'امکان ویرایش و حذف سریع کارت‌ها',
    ],
    tags: ['Vue.js', 'Drag & Drop API', 'CSS Grid', 'LocalStorage'],
    hostedUrl: 'https://example.com/iliya/kanban-tasks',
    githubUrl: 'https://github.com/example/kanban-tasks',
  },
  {
    id: 4,
    icon: '🎵',
    title: 'موزیک پلیر مدرن و گلس‌مورفیک',
    category: 'mini',
    categoryLabel: 'مینی پروژه',
    mockUrl: 'https://iliya.dev/projects/music-player',
    gradient: 'bg-gradient-to-br from-orange-500 via-amber-600 to-slate-900',
    shortDesc: 'پخش‌کننده صوتی چشم‌نواز با اکولایزر انیمیشنی، پلی‌لیست و کنترل‌های پیشرفته صدا.',
    fullDesc: 'یک پلیر موسیقی سفارشی که با استفاده از HTML5 Audio API و طراحی مدرن Glassmorphism ساخته شده است. پشتیبانی از لود کاور موزیک، نوار پیشرفت کشیدنی (Seekbar) و حالت تکرار/شانسی.',
    features: [
      'مدیریت اختصاصی صوتی با HTML5 Audio',
      'طراحی مدرن شیشه‌ای (Glassmorphism) و واکنش‌گرا',
      'پلی‌لیست پویا و تغییر خودکار آهنگ پس از پایان',
      'نوار اسکراب زمانی و کنترل ولوم روان',
    ],
    tags: ['HTML5 Audio', 'JavaScript', 'CSS Animation', 'Glassmorphism'],
    hostedUrl: 'https://example.com/iliya/music-player',
    githubUrl: 'https://github.com/example/music-player',
  },
  {
    id: 5,
    icon: '🔢',
    title: 'ماشین حساب مهندسی و هوشمند',
    category: 'mini',
    categoryLabel: 'مینی پروژه',
    mockUrl: 'https://iliya.dev/projects/smart-calculator',
    gradient: 'bg-gradient-to-br from-amber-600 via-orange-800 to-slate-950',
    shortDesc: 'ماشین حساب تعاملی با پشتیبانی از کلیدهای کیبورد و تاریخچه محاسبات.',
    fullDesc: 'ماشین حساب سریع و دقیق با توانایی پردازش عبارات پیچیده ریاضی، پاک‌کردن گام به گام، تاریخچه محاسبات قبلی و قابلیت تایپ مستقیم از کیبورد کاربر.',
    features: [
      'پردازش عبارات جبری با رعایت اولویت عملگرها',
      'پشتیبانی کامل از کلیدهای صفحه کلید (Keyboard Events)',
      'تب پنجره سوابق محاسبات اخیر',
      'انیمیشن‌های لمسی و کلیک نرم',
    ],
    tags: ['JavaScript', 'DOM Events', 'Tailwind', 'CSS Grid'],
    hostedUrl: 'https://example.com/iliya/smart-calculator',
    githubUrl: 'https://github.com/example/smart-calculator',
  },
  {
    id: 6,
    icon: '🧠',
    title: 'بازی تقویت حافظه تعاملی (Memory Game)',
    category: 'js',
    categoryLabel: 'بازی وب',
    mockUrl: 'https://iliya.dev/projects/memory-game',
    gradient: 'bg-gradient-to-br from-orange-600 via-amber-800 to-slate-950',
    shortDesc: 'بازی چرخش کارت‌های ۳بعدی، ثبت رکورد زمانی و تعداد حرکات.',
    fullDesc: 'بازی پیدا کردن جفت کارت‌های یکسان با انیمیشن‌های سه‌بعدی CSS 3D Flip Cards. این بازی شامل تایمر زمان، شمارنده حرکات، سیستم ثبت بهترین امتیاز و جلوه‌های صوتی است.',
    features: [
      'انیمیشن‌های ۳ بعدی چرخش کارت‌ها در CSS',
      'الگوریتم بر زدن تصادفی کارت‌ها (Fisher-Yates Shuffle)',
      'شمارش هوشمند زمان و تعداد حرکات',
      'پاپ‌آپ پایان بازی و پیام پیروزی',
    ],
    tags: ['Vanilla JS', 'CSS 3D Transforms', 'Algorithms', 'Interactive'],
    hostedUrl: 'https://example.com/iliya/memory-game',
    githubUrl: 'https://github.com/example/memory-game',
  },
]);

const filteredMiniProjects = computed(() => {
  if (selectedCategory.value === 'all') {
    return miniProjects.value;
  }
  return miniProjects.value.filter(p => p.category === selectedCategory.value);
});

const loadInitialProjects = () => {
  const initialList = typeof window !== 'undefined' ? window.__INITIAL_PROJECTS__ : null;
  if (Array.isArray(initialList) && initialList.length > 0) {
    miniProjects.value = initialList;
  }
};

const openProjectModal = (proj) => {
  activeModalProject.value = proj;
};

// Copy to Clipboard Feedback
const copyToast = ref({
  show: false,
  message: '',
});

const copyToClipboard = (text, message, key = null) => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text);
  } else {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
  if (key) {
    copiedKey.value = key;
    setTimeout(() => {
      if (copiedKey.value === key) {
        copiedKey.value = null;
      }
    }, 2000);
  }
  copyToast.value = { show: true, message };
  setTimeout(() => {
    copyToast.value.show = false;
  }, 2500);
};

// Smooth Scroll to Top
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
};

const handleScroll = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  isScrolled.value = scrollTop > 20;

  // Scroll Progress Calculation
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  if (docHeight > 0) {
    scrollProgress.value = (scrollTop / docHeight) * 100;
  }

  // Active section tracker
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 140;
    const sectionId = current.getAttribute('id');
    if (scrollTop > sectionTop && scrollTop <= sectionTop + sectionHeight) {
      activeSection.value = sectionId;
    }
  });
};

const initScrollReveal = () => {
  const targets = document.querySelectorAll('.ag-reveal');
  if (typeof IntersectionObserver === 'undefined') {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => revealObserver.observe(el));
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && activeModalProject.value) {
    activeModalProject.value = null;
  }
};

onMounted(() => {
  document.documentElement.classList.add('dark');
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('keydown', handleKeydown);
  tickTypewriter();
  loadInitialProjects();
  initScrollReveal();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('keydown', handleKeydown);
  if (typewriterTimeout) {
    clearTimeout(typewriterTimeout);
  }
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }
});
</script>
