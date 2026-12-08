<template>
  <section id="about" class="md:col-span-2 md:row-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200 flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 transition-all duration-500">
    <div>
      <div class="w-40 h-40 bg-slate-200 rounded-full mb-6 overflow-hidden ring-4 ring-blue-50">
        <img src="/profile.jpg" alt="Harry Wu" class="w-full h-full object-cover">
      </div>
      <h1 class="text-4xl font-extrabold text-slate-900 tracking-tight">吳柏霖 Harry Wu</h1>
      
      <h2 class="text-lg font-medium text-blue-600 mt-2">{{ dict[currentLang].about.role }}</h2>

      <!-- GitHub & LinkedIn 連結圖示 -->
      <div class="flex items-center gap-3 mt-3">
        <a
          href="https://github.com/harrydulia"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          class="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-900 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        </a>

        <a
          href="https://www.linkedin.com/in/harrywu1129/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          class="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-[#0A66C2] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
          </svg>
        </a>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=wharry1129@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Gmail"
          title="Gmail"
          class="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-[#EA4335] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg class="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
          </svg>
        </a>
        <span class="px-3 py-1 bg-slate-100 rounded-full">Taipei, Taiwan</span>
      </div>
      
      <p class="text-slate-600 mt-5 leading-relaxed">
        {{ dict[currentLang].about.desc1 }}
        <br><br>
        {{ dict[currentLang].about.desc2 }}
        <br><br>
        {{ dict[currentLang].about.desc3 }}
      </p>
    </div>
    <!-- <div class="mt-8 flex flex-wrap gap-4 text-xs font-medium text-slate-500">
      <span class="px-3 py-1 bg-slate-100 rounded-full">11236026@ntub.edu.tw</span>
      <span class="px-3 py-1 bg-slate-100 rounded-full">Taipei, Taiwan</span>
    </div> -->
  </section>
</template>

<script setup>
// 一樣在 script 引入語系變數
import { currentLang, dict } from '../i18n.js';
</script>