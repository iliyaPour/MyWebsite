<template>
  <div class="min-h-screen ag-canvas text-slate-100 font-sans selection:bg-sky-500/30 selection:text-white relative overflow-x-hidden antialiased dir-rtl" dir="rtl">
    <!-- Ambient Space Aurora Background -->
    <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div class="absolute -top-40 right-1/4 w-[600px] h-[600px] rounded-full blur-[150px] animate-aurora" style="background: radial-gradient(circle, rgba(56, 189, 248, 0.14), transparent 70%);"></div>
      <div class="absolute bottom-10 left-10 w-[520px] h-[520px] rounded-full blur-[150px] animate-aurora" style="background: radial-gradient(circle, rgba(99, 102, 241, 0.12), transparent 70%); animation-delay: 4s;"></div>
      <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_55%,transparent_100%)] opacity-60"></div>
    </div>

    <!-- Notification Toast (Glass Pill) -->
    <transition
      enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="toast.show"
        :class="toast.type === 'error' ? 'border-rose-400/45 bg-rose-950/75 text-rose-200' : 'border-sky-400/45 ag-glass-strong text-sky-200'"
        class="fixed top-6 left-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-2xl backdrop-blur-2xl max-w-md"
      >
        <span class="text-xl">{{ toast.type === 'error' ? '⚠️' : '✨' }}</span>
        <span class="text-sm font-medium">{{ toast.message }}</span>
        <button @click="toast.show = false" class="mr-auto text-slate-400 hover:text-white p-1 cursor-pointer">
          ✕
        </button>
      </div>
    </transition>

    <!-- Content Container -->
    <div class="relative z-10">

      <!-- ============================================== -->
      <!-- VIEW 1: LOGIN CARD (When not authenticated) -->
      <!-- ============================================== -->
      <div v-if="!isAuthenticated && !isCheckingAuth" class="min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div class="w-full max-w-md ag-glass-strong rounded-3xl p-8 sm:p-10 relative overflow-hidden">
          <!-- Subtle Cosmic Specular Top Line -->
          <div class="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"></div>

          <div class="text-center mb-8">
            <div class="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-3xl mx-auto mb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
              🔐
            </div>
            <h1 class="text-2xl font-black text-white mb-2">پیشخوان مدیریت ایلیا</h1>
            <p class="text-slate-400 text-sm">لطفاً برای مدیریت پروژه‌ها رمز عبور مدیر را وارد کنید.</p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-5">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">رمز عبور پیشخوان</label>
              <div class="relative">
                <input
                  v-model="loginPassword"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="رمز عبور مدیر را وارد کنید..."
                  required
                  autofocus
                  class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 focus:ring-1 focus:ring-sky-400/40 text-white rounded-2xl px-4 py-3.5 text-sm transition-all duration-200 outline-none pr-4 pl-14 backdrop-blur-md"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-300 text-xs px-1.5 py-1 rounded-lg hover:bg-white/[0.06] cursor-pointer transition"
                >
                  {{ showPassword ? 'مخفی' : 'نمایش' }}
                </button>
              </div>
            </div>

            <div v-if="loginError" class="p-3 bg-rose-950/60 border border-rose-500/40 rounded-2xl text-rose-200 text-xs flex items-center gap-2">
              <span>⚠️</span>
              <span>{{ loginError }}</span>
            </div>

            <button
              type="submit"
              :disabled="isSubmittingLogin"
              class="w-full py-3.5 px-6 rounded-2xl font-bold text-white ag-btn-primary active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg v-if="isSubmittingLogin" class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
              </svg>
              <span>{{ isSubmittingLogin ? 'در حال ورود...' : 'ورود به پنل' }}</span>
            </button>
          </form>

          <div class="mt-8 pt-6 border-t border-white/[0.08] text-center">
            <router-link
              to="/"
              class="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-sky-300 transition-colors"
            >
              <span>←</span>
              <span>بازگشت به صفحه اصلی رزومه</span>
            </router-link>
          </div>
        </div>
      </div>

      <!-- ============================================== -->
      <!-- VIEW 2: LOADING INITIAL AUTH CHECK -->
      <!-- ============================================== -->
      <div v-else-if="isCheckingAuth" class="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div class="w-12 h-12 border-3 border-sky-400 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p class="text-slate-400 text-sm">در حال بررسی احراز هویت...</p>
      </div>

      <!-- ============================================== -->
      <!-- VIEW 3: AUTHENTICATED ADMIN DASHBOARD -->
      <!-- ============================================== -->
      <div v-else class="min-h-screen pb-20">
        <!-- Floating Glass Header -->
        <header class="sticky top-0 z-30 pt-3 px-3 sm:px-6">
          <div class="max-w-7xl mx-auto rounded-3xl ag-glass-strong px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <!-- Brand / Title -->
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
                ⚡
              </div>
              <div>
                <h1 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span>مدیریت پروژه‌ها</span>
                  <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ag-glass-pill text-sky-300">مدیر</span>
                </h1>
                <p class="text-xs text-slate-400 hidden sm:block">پیشخوان اختصاصی افزودن و حذف پروژه‌های وب‌سایت</p>
              </div>
            </div>

            <!-- Actions Header -->
            <div class="flex items-center gap-2 sm:gap-2.5 flex-wrap">
              <router-link
                to="/"
                target="_blank"
                class="px-3.5 py-2 rounded-full text-xs font-semibold ag-glass-pill text-slate-200 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
                title="مشاهده سایت در تب جدید"
              >
                <span>مشاهده سایت</span>
                <span class="text-xs">↗</span>
              </router-link>

              <button
                @click="openPasswordModal"
                class="px-3.5 py-2 rounded-full text-xs font-semibold ag-glass-pill text-sky-300 hover:bg-sky-400/15 hover:border-sky-400/40 transition-all flex items-center gap-1.5 cursor-pointer"
                title="تغییر رمز عبور پیشخوان"
              >
                <span>🔑</span>
                <span class="hidden sm:inline">تغییر رمز</span>
              </button>

              <button
                @click="openCreateModal"
                class="px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-white ag-btn-primary flex items-center gap-1.5 cursor-pointer"
              >
                <span class="text-base font-bold">+</span>
                <span>افزودن پروژه جدید</span>
              </button>

              <button
                @click="handleLogout"
                class="px-3.5 py-2 rounded-full text-xs font-semibold bg-rose-500/10 border border-rose-400/25 text-rose-300 hover:bg-rose-500/20 hover:border-rose-400/45 transition-all cursor-pointer"
                title="خروج از حساب مدیر"
              >
                خروج
              </button>
            </div>
          </div>
        </header>

        <!-- Main Body -->
        <main class="max-w-7xl mx-auto px-4 sm:px-8 pt-8">
          <!-- Overview Stats (Bento Glass Tiles) -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div class="ag-glass rounded-3xl p-5">
              <div class="text-slate-400 text-xs font-medium mb-1">تعداد کل پروژه‌ها</div>
              <div class="text-3xl font-black text-white flex items-baseline gap-2">
                <span class="text-gradient-cosmic">{{ projects.length }}</span>
                <span class="text-xs text-sky-300 font-normal">پروژه فعال</span>
              </div>
            </div>

            <div class="ag-glass rounded-3xl p-5">
              <div class="text-slate-400 text-xs font-medium mb-1">دسته‌بندی‌ها</div>
              <div class="flex items-center gap-2 mt-2 flex-wrap">
                <span class="text-xs px-2.5 py-1 rounded-full bg-sky-400/10 text-sky-300 border border-sky-400/25">
                  وب‌اپ ({{ countByCategory('webapps') }})
                </span>
                <span class="text-xs px-2.5 py-1 rounded-full bg-indigo-400/10 text-indigo-300 border border-indigo-400/25">
                  جاوااسکریپت ({{ countByCategory('js') }})
                </span>
                <span class="text-xs px-2.5 py-1 rounded-full bg-white/[0.06] text-slate-300 border border-white/10">
                  مینی پروژه‌ها ({{ countByCategory('mini') }})
                </span>
              </div>
            </div>

            <div class="ag-glass rounded-3xl p-5 flex flex-col justify-between">
              <div class="text-slate-400 text-xs font-medium mb-1">وضعیت دیتابیس</div>
              <div class="flex items-center justify-between text-xs text-emerald-300 font-semibold mt-2">
                <span class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                  همگام با دیتابیس زنده
                </span>
                <button @click="fetchProjects" class="text-slate-300 hover:text-sky-300 text-xs underline cursor-pointer">
                  رفرش لیست
                </button>
              </div>
            </div>
          </div>

          <!-- Filter & Search Bar -->
          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div class="inline-flex items-center gap-1.5 p-1 rounded-full ag-glass w-full sm:w-auto overflow-x-auto">
              <button
                v-for="cat in categories"
                :key="cat.id"
                @click="selectedCategory = cat.id"
                :class="selectedCategory === cat.id ? 'bg-white/15 text-white font-bold border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]' : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent'"
                class="px-4 py-1.5 rounded-full text-xs transition-all whitespace-nowrap cursor-pointer"
              >
                {{ cat.name }}
              </button>
            </div>

            <div class="relative w-full sm:w-72">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="جستجو در پروژه‌ها..."
                class="w-full ag-glass-soft focus:border-sky-400/60 text-white rounded-full px-4 py-2.5 text-xs outline-none transition-all pl-9"
              />
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
            </div>
          </div>

          <!-- Projects Grid -->
          <div v-if="isLoadingProjects" class="py-20 text-center">
            <div class="w-10 h-10 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p class="text-xs text-slate-400">در حال دریافت پروژه‌ها...</p>
          </div>

          <div v-else-if="filteredProjects.length === 0" class="py-20 text-center ag-glass rounded-3xl p-8">
            <div class="text-4xl mb-3">📂</div>
            <h3 class="text-base font-bold text-white mb-1">پروژه‌ای یافت نشد</h3>
            <p class="text-xs text-slate-400 mb-6">هیچ پروژه‌ای با این مشخصات وجود ندارد یا هنوز پروژه‌ای ثبت نکرده‌اید.</p>
            <button
              @click="openCreateModal"
              class="px-5 py-2.5 rounded-full text-xs font-bold text-white ag-btn-primary cursor-pointer"
            >
              افزودن اولین پروژه
            </button>
          </div>

          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="project in filteredProjects"
              :key="project.id"
              class="group ag-glass ag-glass-interactive rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden"
            >
              <!-- Card Top Specular Accent -->
              <div class="absolute top-0 right-0 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"></div>

              <div>
                <!-- Header: Image/Thumbnail & Category & Action menu -->
                <div class="flex items-center justify-between gap-3 mb-4">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                      <img
                        v-if="project.image"
                        :src="project.image"
                        :alt="project.title"
                        class="w-full h-full object-cover"
                      />
                      <svg v-else class="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <span class="text-[11px] font-semibold text-sky-300 px-2.5 py-0.5 rounded-full ag-glass-pill">
                        {{ project.categoryLabel || project.category }}
                      </span>
                    </div>
                  </div>

                  <div class="flex items-center gap-1.5">
                    <button
                      @click="openEditModal(project)"
                      class="p-2 rounded-full ag-glass-pill hover:bg-sky-400/15 hover:border-sky-400/40 hover:text-sky-300 text-slate-300 transition-colors text-xs cursor-pointer"
                      title="ویرایش پروژه"
                    >
                      ✏️
                    </button>
                    <button
                      @click="confirmDelete(project)"
                      class="p-2 rounded-full ag-glass-pill hover:bg-rose-500/20 hover:border-rose-400/40 hover:text-rose-300 text-slate-300 transition-colors text-xs cursor-pointer"
                      title="حذف پروژه"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <!-- Title & Description -->
                <h3 class="text-base font-bold text-white mb-2 group-hover:text-sky-300 transition-colors line-clamp-1">
                  {{ project.title }}
                </h3>
                <p class="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-2">
                  {{ project.shortDesc || 'بدون توضیحات کوتاه' }}
                </p>

                <!-- Tags -->
                <div class="flex flex-wrap gap-1.5 mb-6">
                  <span
                    v-for="(tag, tIdx) in (project.tags || []).slice(0, 4)"
                    :key="tIdx"
                    class="text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.05] text-slate-300 border border-white/[0.08]"
                  >
                    #{{ tag }}
                  </span>
                  <span v-if="(project.tags || []).length > 4" class="text-[10px] text-slate-500 self-center">
                    +{{ project.tags.length - 4 }}
                  </span>
                </div>
              </div>

              <!-- Footer Links -->
              <div class="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <a
                  v-if="project.hostedUrl"
                  :href="project.hostedUrl"
                  target="_blank"
                  class="text-sky-300 hover:text-sky-200 font-medium flex items-center gap-1 transition-colors"
                >
                  <span>دموی آنلاین</span>
                  <span>↗</span>
                </a>
                <span v-else class="text-slate-600 text-[11px]">بدون لینک دمو</span>

                <a
                  v-if="project.githubUrl"
                  :href="project.githubUrl"
                  target="_blank"
                  class="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>گیت‌هاب</span>
                  <span>↗</span>
                </a>
                <span v-else class="text-slate-600 text-[11px]">بدون ریپازیتوری</span>
              </div>
            </div>
          </div>
        </main>

        <!-- ============================================== -->
        <!-- MODAL: ADD / EDIT PROJECT -->
        <!-- ============================================== -->
        <transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-95"
        >
          <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden bg-[#03050A]/80 backdrop-blur-2xl" @click.self="closeModal">
            <div class="ag-glass-strong rounded-3xl w-full max-w-2xl overflow-hidden relative flex flex-col max-h-[92vh] sm:max-h-[88vh]">
              <form @submit.prevent="saveProject" class="flex flex-col h-full overflow-hidden">
                <!-- Modal Header (Sticky) -->
                <div class="shrink-0 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/[0.08] flex items-center justify-between bg-white/[0.03] z-10">
                  <div class="flex items-center gap-2">
                    <span class="text-xl">{{ isEditing ? '✏️' : '✨' }}</span>
                    <h3 class="text-sm sm:text-base font-bold text-white">
                      {{ isEditing ? 'ویرایش پروژه' : 'افزودن پروژه جدید' }}
                    </h3>
                  </div>
                  <button
                    type="button"
                    @click="closeModal"
                    class="w-7 h-7 sm:w-8 sm:h-8 rounded-full ag-glass-pill hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                <!-- Modal Form Body (Scrollable) -->
                <div class="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4 sm:space-y-5 text-xs">
                <!-- Title -->
                <div>
                  <label class="block font-semibold text-slate-300 mb-1.5">عنوان پروژه <span class="text-sky-400">*</span></label>
                  <input
                    v-model="form.title"
                    type="text"
                    placeholder="مثال: فروشگاه اینترنتی مدرن"
                    required
                    class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                  />
                </div>

                <!-- Project Screenshot / Image Upload & URL -->
                <div class="p-4 rounded-2xl ag-glass-soft space-y-3">
                  <div class="flex items-center justify-between">
                    <label class="block font-semibold text-slate-200">
                      تصویر / اسکرین‌شات سایت پروژه
                    </label>
                    <span v-if="form.isUploadingImage" class="text-sky-300 text-[11px] flex items-center gap-1.5">
                      <svg class="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                      </svg>
                      در حال آپلود عکس...
                    </span>
                  </div>

                  <!-- Image Preview Box (If image chosen) -->
                  <div v-if="form.imagePreview || form.image" class="relative rounded-2xl overflow-hidden border border-white/15 bg-black/40 max-h-48 group">
                    <img
                      :src="form.imagePreview || form.image"
                      alt="پیش‌نمایش تصویر پروژه"
                      class="w-full h-44 object-cover object-top"
                    />
                    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        type="button"
                        @click="triggerFileInput"
                        class="px-4 py-1.5 rounded-full ag-btn-primary text-white font-bold text-xs transition cursor-pointer"
                      >
                        تغییر عکس
                      </button>
                      <button
                        type="button"
                        @click="removeImage"
                        class="px-4 py-1.5 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white font-bold text-xs transition cursor-pointer"
                      >
                        حذف عکس
                      </button>
                    </div>
                  </div>

                  <!-- Upload Area (when no image) -->
                  <div
                    v-else
                    @click="triggerFileInput"
                    class="border-2 border-dashed border-white/15 hover:border-sky-400/60 rounded-2xl p-5 text-center cursor-pointer transition-colors bg-white/[0.02] hover:bg-white/[0.05]"
                  >
                    <div class="text-2xl mb-1.5 text-slate-400">📷</div>
                    <p class="text-slate-200 font-semibold text-xs">برای آپلود اسکرین‌شات سایت کلیک کنید</p>
                    <p class="text-slate-500 text-[10px] mt-1">فرمت‌های مجاز: JPG, PNG, WEBP تا سقف ۵ مگابایت</p>
                  </div>

                  <!-- Hidden File Input -->
                  <input
                    ref="fileInputRef"
                    type="file"
                    accept="image/*"
                    @change="handleImageUpload"
                    class="hidden"
                  />

                  <!-- Optional Direct Image URL -->
                  <div class="pt-1">
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] text-slate-400 shrink-0">یا آدرس مستقیم عکس:</span>
                      <input
                        v-model="form.image"
                        @input="form.imagePreview = form.image"
                        type="text"
                        placeholder="https://... یا /images/..."
                        class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-xl px-3 py-1.5 text-white text-[11px] outline-none dir-ltr transition"
                      />
                    </div>
                  </div>
                </div>

                <!-- Category & Label -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1.5">دسته‌بندی <span class="text-sky-400">*</span></label>
                    <select
                      v-model="form.category"
                      @change="handleCategoryChange"
                      class="w-full bg-[#0B101B] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                    >
                      <option value="webapps">اپلیکیشن وب (webapps)</option>
                      <option value="js">جاوااسکریپت & API (js)</option>
                      <option value="mini">مینی پروژه (mini)</option>
                    </select>
                  </div>
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1.5">برچسب نمایشی دسته‌بندی</label>
                    <input
                      v-model="form.categoryLabel"
                      type="text"
                      placeholder="مثال: اپلیکیشن وب"
                      class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                    />
                  </div>
                </div>

                <!-- Short Description -->
                <div>
                  <label class="block font-semibold text-slate-300 mb-1.5">توضیح کوتاه کارت (Short Description) <span class="text-sky-400">*</span></label>
                  <textarea
                    v-model="form.shortDesc"
                    rows="2"
                    placeholder="یک یا دو جمله برای معرفی مختصر در کارت پروژه..."
                    required
                    class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none resize-none transition"
                  ></textarea>
                </div>

                <!-- Full Description -->
                <div>
                  <label class="block font-semibold text-slate-300 mb-1.5">توضیحات کامل (نمایش داخل مودال جزئیات)</label>
                  <textarea
                    v-model="form.fullDesc"
                    rows="3"
                    placeholder="توضیحات جامع درباره نحوه کار، چالش‌ها و پیاده‌سازی پروژه..."
                    class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                  ></textarea>
                </div>

                <!-- URLs: Hosted & Github -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1.5">آدرس دموی آنلاین (Hosted URL)</label>
                    <input
                      v-model="form.hostedUrl"
                      type="url"
                      placeholder="https://example.com/demo"
                      class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none ltr text-left transition"
                    />
                  </div>
                  <div>
                    <label class="block font-semibold text-slate-300 mb-1.5">آدرس گیت‌هاب (Github URL)</label>
                    <input
                      v-model="form.githubUrl"
                      type="url"
                      placeholder="https://github.com/iliya/repo"
                      class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none ltr text-left transition"
                    />
                  </div>
                </div>

                <!-- Tags (Comma Separated) -->
                <div>
                  <label class="block font-semibold text-slate-300 mb-1.5">تگ‌ها و مهارت‌های استفاده‌شده (با ویرگول یا کاما جدا کنید)</label>
                  <input
                    v-model="form.tagsInput"
                    type="text"
                    placeholder="Vue.js, Tailwind, JavaScript, REST API"
                    class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                  />
                </div>

                <!-- Key Features (One per line) -->
                <div>
                  <label class="block font-semibold text-slate-300 mb-1.5">ویژگی‌ها و قابلیت‌های کلیدی (هر سطر یک ویژگی)</label>
                  <textarea
                    v-model="form.featuresInput"
                    rows="3"
                    placeholder="پشتیبانی از جستجوی سریع
پاسخ‌گویی کامل روی موبایل
ارتباط با API"
                    class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                  ></textarea>
                </div>

                <!-- Error notice if any -->
                <div v-if="modalError" class="p-3 bg-rose-950/60 border border-rose-500/40 rounded-2xl text-rose-200 text-xs">
                  {{ modalError }}
                </div>
              </div>

              <!-- Form Action Buttons (Sticky Footer) -->
              <div class="shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 border-t border-white/[0.08] bg-white/[0.03] flex items-center justify-end gap-3 z-10">
                <button
                  type="button"
                  @click="closeModal"
                  class="px-4 sm:px-5 py-2.5 rounded-full ag-glass-pill hover:bg-white/10 text-slate-200 transition-colors cursor-pointer text-xs font-semibold"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  :disabled="isSavingProject || form.isUploadingImage"
                  class="px-5 sm:px-6 py-2.5 rounded-full font-bold text-white ag-btn-primary disabled:opacity-50 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed text-xs"
                >
                  <svg v-if="isSavingProject || form.isUploadingImage" class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                  <span>
                    {{ form.isUploadingImage ? 'در حال آپلود عکس...' : (isSavingProject ? 'در حال ذخیره...' : (isEditing ? 'بروزرسانی پروژه' : 'افزودن به سایت')) }}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
        </transition>

        <!-- ============================================== -->
        <!-- MODAL: CONFIRM DELETE -->
        <!-- ============================================== -->
        <transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-95"
        >
          <div v-if="deleteModal.show" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#03050A]/80 backdrop-blur-2xl overflow-hidden" @click.self="deleteModal.show = false">
            <div class="ag-glass-strong rounded-3xl p-5 sm:p-6 w-full max-w-md relative max-h-[92vh] sm:max-h-[88vh] overflow-y-auto overscroll-contain">
              <div class="text-center mb-5">
                <div class="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-400/30 flex items-center justify-center text-2xl mx-auto mb-3">
                  🗑️
                </div>
                <h3 class="text-base font-bold text-white mb-1">حذف دائمی پروژه</h3>
                <p class="text-xs text-slate-400">
                  آیا از حذف پروژه <strong class="text-sky-300">«{{ deleteModal.project?.title }}»</strong> اطمینان دارید؟ این عمل غیرقابل بازگشت است.
                </p>
              </div>

              <div class="flex items-center justify-center gap-3">
                <button
                  type="button"
                  @click="deleteModal.show = false"
                  class="px-5 py-2.5 rounded-full ag-glass-pill hover:bg-white/10 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  @click="executeDelete"
                  :disabled="deleteModal.isDeleting"
                  class="px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                >
                  <svg v-if="deleteModal.isDeleting" class="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                  <span>{{ deleteModal.isDeleting ? 'در حال حذف...' : 'بله، حذف کن' }}</span>
                </button>
              </div>
            </div>
          </div>
        </transition>

        <!-- ============================================== -->
        <!-- MODAL: CHANGE ADMIN PASSWORD -->
        <!-- ============================================== -->
        <transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-95"
        >
          <div v-if="passwordModal.show" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#03050A]/80 backdrop-blur-2xl overflow-hidden" @click.self="passwordModal.show = false">
            <div class="ag-glass-strong rounded-3xl p-5 sm:p-6 w-full max-w-md relative max-h-[92vh] sm:max-h-[88vh] overflow-y-auto overscroll-contain">
              <div class="flex items-center justify-between mb-5">
                <div class="flex items-center gap-2">
                  <span class="text-xl">🔑</span>
                  <h3 class="text-base font-bold text-white">تغییر رمز عبور پیشخوان</h3>
                </div>
                <button @click="passwordModal.show = false" class="w-8 h-8 rounded-full ag-glass-pill text-slate-300 hover:text-white flex items-center justify-center cursor-pointer">✕</button>
              </div>

              <form @submit.prevent="handleChangePassword" class="space-y-4 text-xs">
                <div>
                  <label class="block font-semibold text-slate-300 mb-1.5">رمز عبور فعلی</label>
                  <input
                    v-model="passwordModal.currentPassword"
                    type="password"
                    required
                    placeholder="رمز فعلی (مثلاً iliya1234)"
                    class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                  />
                </div>

                <div>
                  <label class="block font-semibold text-slate-300 mb-1.5">رمز عبور جدید (حداقل ۶ کاراکتر)</label>
                  <input
                    v-model="passwordModal.newPassword"
                    type="password"
                    required
                    minlength="6"
                    placeholder="رمز عبور جدید خود را وارد کنید..."
                    class="w-full bg-white/[0.04] border border-white/10 focus:border-sky-400/70 rounded-2xl px-3.5 py-2.5 text-white outline-none transition"
                  />
                </div>

                <div v-if="passwordModal.error" class="p-3 bg-rose-950/60 border border-rose-500/40 rounded-2xl text-rose-200 text-xs">
                  {{ passwordModal.error }}
                </div>

                <div class="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    @click="passwordModal.show = false"
                    class="px-5 py-2.5 rounded-full ag-glass-pill hover:bg-white/10 text-slate-200 transition-colors cursor-pointer"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    :disabled="passwordModal.isSubmitting"
                    class="px-5 py-2.5 rounded-full font-bold text-white ag-btn-primary disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <svg v-if="passwordModal.isSubmitting" class="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    <span>{{ passwordModal.isSubmitting ? 'در حال ثبت...' : 'ذخیره رمز جدید' }}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </transition>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

// CSRF helper
const getCsrfToken = () => {
  return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
};

// State
const isAuthenticated = ref(false);
const isCheckingAuth = ref(true);
const loginPassword = ref('');
const showPassword = ref(false);
const isSubmittingLogin = ref(false);
const loginError = ref('');

const projects = ref([]);
const isLoadingProjects = ref(false);
const searchQuery = ref('');
const selectedCategory = ref('all');

const categories = [
  { id: 'all', name: 'همه پروژه‌ها' },
  { id: 'webapps', name: 'اپلیکیشن وب' },
  { id: 'js', name: 'جاوااسکریپت & API' },
  { id: 'mini', name: 'مینی پروژه‌ها' },
];

// Toast notification
const toast = ref({
  show: false,
  message: '',
  type: 'success',
});

const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type };
  setTimeout(() => {
    toast.value.show = false;
  }, 4000);
};

// Modal State
const showModal = ref(false);
const isEditing = ref(false);
const isSavingProject = ref(false);
const modalError = ref('');

const form = ref({
  id: null,
  title: '',
  category: 'webapps',
  categoryLabel: 'اپلیکیشن وب',
  image: '',
  imagePreview: '',
  isUploadingImage: false,
  shortDesc: '',
  fullDesc: '',
  hostedUrl: '',
  githubUrl: '',
  tagsInput: '',
  featuresInput: '',
});

const fileInputRef = ref(null);

// Delete Modal State
const deleteModal = ref({
  show: false,
  project: null,
  isDeleting: false,
});

// Password Modal State
const passwordModal = ref({
  show: false,
  currentPassword: '',
  newPassword: '',
  isSubmitting: false,
  error: '',
});

const openPasswordModal = () => {
  passwordModal.value = {
    show: true,
    currentPassword: '',
    newPassword: '',
    isSubmitting: false,
    error: '',
  };
};

const handleChangePassword = async () => {
  passwordModal.value.error = '';
  passwordModal.value.isSubmitting = true;

  try {
    const res = await fetch('/api/admin/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': getCsrfToken(),
      },
      credentials: 'same-origin',
      body: JSON.stringify({
        current_password: passwordModal.value.currentPassword,
        new_password: passwordModal.value.newPassword,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      showToast('رمز عبور شما با موفقیت تغییر کرد! 🎉');
      passwordModal.value.show = false;
    } else {
      passwordModal.value.error = data.errors?.current_password?.[0] || data.errors?.new_password?.[0] || data.message || 'خطا در تغییر رمز عبور.';
    }
  } catch (err) {
    passwordModal.value.error = 'خطا در ارتباط با سرور.';
  } finally {
    passwordModal.value.isSubmitting = false;
  }
};

// Filtered Projects
const filteredProjects = computed(() => {
  return projects.value.filter((p) => {
    const matchesCategory = selectedCategory.value === 'all' || p.category === selectedCategory.value;
    const query = searchQuery.value.trim().toLowerCase();
    const matchesQuery = !query || 
      p.title?.toLowerCase().includes(query) || 
      p.shortDesc?.toLowerCase().includes(query) || 
      (p.tags || []).some(t => t.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });
});

const countByCategory = (cat) => {
  return projects.value.filter(p => p.category === cat).length;
};

// Auth Checking
const checkAuth = async () => {
  isCheckingAuth.value = true;
  try {
    const res = await fetch('/api/admin/check', {
      headers: {
        'Accept': 'application/json',
      },
      credentials: 'same-origin',
    });
    if (res.ok) {
      const data = await res.json();
      isAuthenticated.value = !!data.authenticated;
      if (isAuthenticated.value) {
        fetchProjects();
      }
    } else {
      isAuthenticated.value = false;
    }
  } catch (err) {
    console.error('Error checking auth:', err);
    isAuthenticated.value = false;
  } finally {
    isCheckingAuth.value = false;
  }
};

// Login Action
const handleLogin = async () => {
  loginError.value = '';
  isSubmittingLogin.value = true;
  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': getCsrfToken(),
      },
      credentials: 'same-origin',
      body: JSON.stringify({
        password: loginPassword.value,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      isAuthenticated.value = true;
      loginPassword.value = '';
      showToast('خوش آمدید! ورود به پیشخوان مدیریت با موفقیت انجام شد.');
      fetchProjects();
    } else {
      loginError.value = data.errors?.password?.[0] || data.message || 'رمز عبور اشتباه است.';
    }
  } catch (err) {
    loginError.value = 'خطا در ارتباط با سرور. لطفاً مجدداً تلاش کنید.';
  } finally {
    isSubmittingLogin.value = false;
  }
};

// Logout Action
const handleLogout = async () => {
  try {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': getCsrfToken(),
      },
      credentials: 'same-origin',
    });
  } catch (err) {
    console.error(err);
  } finally {
    isAuthenticated.value = false;
    showToast('شما از حساب مدیریت خارج شدید.');
  }
};

// Fetch Projects from Protected Admin API
const fetchProjects = async () => {
  isLoadingProjects.value = true;
  try {
    const res = await fetch('/api/admin/projects', {
      headers: { 'Accept': 'application/json' },
      credentials: 'same-origin',
    });
    if (res.ok) {
      const json = await res.json();
      const list = json.data || json;
      projects.value = list;
      if (typeof window !== 'undefined') {
        window.__INITIAL_PROJECTS__ = list;
      }
    }
  } catch (err) {
    showToast('خطا در دریافت لیست پروژه‌ها', 'error');
  } finally {
    isLoadingProjects.value = false;
  }
};

// Category change handler
const handleCategoryChange = () => {
  if (form.value.category === 'webapps') {
    form.value.categoryLabel = 'اپلیکیشن وب';
  } else if (form.value.category === 'js') {
    form.value.categoryLabel = 'جاوااسکریپت & API';
  } else if (form.value.category === 'mini') {
    form.value.categoryLabel = 'مینی پروژه';
  }
};

// Image upload handlers
const triggerFileInput = () => {
  fileInputRef.value?.click();
};

const handleImageUpload = async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  form.value.imagePreview = URL.createObjectURL(file);
  form.value.isUploadingImage = true;
  modalError.value = '';

  const formData = new FormData();
  formData.append('image', file);

  try {
    const res = await fetch('/api/admin/projects/upload-image', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': getCsrfToken(),
      },
      credentials: 'same-origin',
      body: formData,
    });

    const data = await res.json();
    if (res.ok && data.url) {
      form.value.image = data.url;
      showToast('عکس با موفقیت آپلود شد ✨');
    } else {
      modalError.value = data.message || 'خطا در آپلود عکس.';
    }
  } catch (err) {
    modalError.value = 'خطا در ارتباط با سرور هنگام آپلود عکس.';
  } finally {
    form.value.isUploadingImage = false;
  }
};

const removeImage = () => {
  form.value.image = '';
  form.value.imagePreview = '';
  if (fileInputRef.value) {
    fileInputRef.value.value = '';
  }
};

// Open Create Modal
const openCreateModal = () => {
  isEditing.value = false;
  modalError.value = '';
  form.value = {
    id: null,
    title: '',
    category: 'webapps',
    categoryLabel: 'اپلیکیشن وب',
    image: '',
    imagePreview: '',
    isUploadingImage: false,
    shortDesc: '',
    fullDesc: '',
    hostedUrl: '',
    githubUrl: '',
    tagsInput: 'HTML, CSS, JavaScript',
    featuresInput: '',
  };
  showModal.value = true;
};

// Open Edit Modal
const openEditModal = (project) => {
  isEditing.value = true;
  modalError.value = '';
  form.value = {
    id: project.id,
    title: project.title,
    category: project.category || 'webapps',
    categoryLabel: project.categoryLabel || 'اپلیکیشن وب',
    image: project.image || '',
    imagePreview: project.image || '',
    isUploadingImage: false,
    shortDesc: project.shortDesc || '',
    fullDesc: project.fullDesc || '',
    hostedUrl: project.hostedUrl || '',
    githubUrl: project.githubUrl || '',
    tagsInput: Array.isArray(project.tags) ? project.tags.join(', ') : '',
    featuresInput: Array.isArray(project.features) ? project.features.join('\n') : '',
  };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

// Save Project (Create or Update)
const saveProject = async () => {
  if (form.value.isUploadingImage) {
    modalError.value = 'لطفاً تا اتمام بارگذاری تصویر منتظر بمانید...';
    return;
  }

  modalError.value = '';
  isSavingProject.value = true;

  // Process tags & features
  const tags = form.value.tagsInput
    .split(/[,،]/)
    .map(t => t.trim())
    .filter(Boolean);

  const features = form.value.featuresInput
    .split('\n')
    .map(f => f.trim())
    .filter(Boolean);

  let cleanImage = form.value.image ? form.value.image.trim() : null;
  if (cleanImage && !cleanImage.startsWith('http') && !cleanImage.startsWith('/')) {
    cleanImage = '/' + cleanImage;
  }

  const payload = {
    title: form.value.title,
    category: form.value.category,
    category_label: form.value.categoryLabel,
    image: cleanImage,
    short_desc: form.value.shortDesc,
    full_desc: form.value.fullDesc,
    hosted_url: form.value.hostedUrl || null,
    github_url: form.value.githubUrl || null,
    tags: tags.length > 0 ? tags : null,
    features: features.length > 0 ? features : null,
  };

  try {
    const url = isEditing.value ? `/api/admin/projects/${form.value.id}` : '/api/admin/projects';

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': getCsrfToken(),
        'X-HTTP-Method-Override': isEditing.value ? 'PUT' : 'POST',
      },
      credentials: 'same-origin',
      body: JSON.stringify({
        ...payload,
        _method: isEditing.value ? 'PUT' : 'POST',
      }),
    });

    const data = await res.json();

    if (res.ok) {
      showToast(isEditing.value ? 'پروژه با موفقیت ویرایش شد.' : 'پروژه جدید با موفقیت اضافه شد!');
      closeModal();
      await fetchProjects();
    } else {
      modalError.value = data.message || 'خطا در ذخیره پروژه. لطفاً ورودی‌ها را بررسی کنید.';
    }
  } catch (err) {
    modalError.value = 'خطا در ارتباط با سرور.';
  } finally {
    isSavingProject.value = false;
  }
};

// Confirm Delete
const confirmDelete = (project) => {
  deleteModal.value = {
    show: true,
    project,
    isDeleting: false,
  };
};

// Execute Delete
const executeDelete = async () => {
  if (!deleteModal.value.project) return;
  deleteModal.value.isDeleting = true;

  try {
    const res = await fetch(`/api/admin/projects/${deleteModal.value.project.id}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'X-CSRF-TOKEN': getCsrfToken(),
      },
      credentials: 'same-origin',
    });

    if (res.ok) {
      showToast('پروژه با موفقیت حذف گردید.');
      deleteModal.value.show = false;
      await fetchProjects();
    } else {
      showToast('خطا در حذف پروژه!', 'error');
    }
  } catch (err) {
    showToast('خطای شبکه هنگام حذف پروژه', 'error');
  } finally {
    deleteModal.value.isDeleting = false;
  }
};

onMounted(() => {
  checkAuth();
});
</script>
