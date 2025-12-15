<script lang="ts" setup>
import aboutIllustration from "@/assets/about-illustration.svg"

const navLinks = [
  { label: "关于我们", href: "#" },
  { label: "产品", href: "#" },
  { label: "生态", href: "#" },
  { label: "支持", href: "#" },
]
</script>

<template>
  <div class="min-h-screen bg-[#161618] text-[#F7F7FA]">
    <!-- 顶部导航 -->
    <header class="h-16 bg-[#0D0C0F] flex items-center px-6 lg:px-12">
      <div
        class="flex items-center gap-2 text-white text-lg font-semibold tracking-wide"
      >
        <span class="w-8 h-8 rounded bg-white/10" />
        <span>BestXX</span>
      </div>
      <nav
        class="ml-auto hidden md:flex items-center gap-8 text-[14px] leading-[20px] text-[#C3C3C7]"
      >
        <a
          v-for="link in navLinks"
          :key="link.label"
          class="hover:text-white transition-colors"
          :href="link.href"
        >
          {{ link.label }}
        </a>
      </nav>
      <button
        class="ml-4 md:ml-6 h-10 px-4 rounded-full bg-white text-black text-[14px] leading-[20px] font-semibold"
      >
        登录/注册
      </button>
    </header>

    <!-- 主体 -->
    <main class="flex-1 flex flex-col items-center px-6 py-[100px] gap-20">
      <section class="w-full max-w-[1200px] space-y-12">
        <div class="text-center space-y-3">
          <p
            class="text-[12px] leading-[18px] uppercase tracking-[0.3em] text-[#C3C3C7]"
          >
            About Us
          </p>
          <h1 class="text-[40px] leading-[52px] font-bold text-white">
            bestxx官网（关于我们）
          </h1>
          <p
            class="text-[14px] leading-[22px] text-[#C3C3C7] max-w-3xl mx-auto"
          >
            全球 SportsFi
            经济体，连接体育、金融与区块链，让每一次参与都能创造价值。
          </p>
        </div>

        <div class="grid gap-6 lg:gap-9 lg:grid-cols-2 justify-center">
          <!-- Vision 卡片 -->
          <article
            class="relative bg-[#1C1D1F] rounded-[24px] w-full lg:max-w-[582px] min-h-[280px] p-10 flex flex-col gap-3"
          >
            <div class="space-y-3">
              <h2 class="text-[28px] leading-[36px] font-bold text-white">
                Vision
              </h2>
              <p
                class="text-[14px] leading-[20px] text-[#C3C3C7] max-w-[490px]"
              >
                BestXX is more than a platform — it’s a global SportsFi economy,
                built on fairness, shared ownership, and transparency. It unites
                three worlds — sports, finance, and blockchain — into a seamless
                experience where every action generates value.
              </p>
            </div>
            <img
              :src="aboutIllustration"
              alt="SportsFi illustration"
              class="absolute right-10 bottom-10 w-[200px] h-[154px] rounded-lg object-contain"
            />
          </article>

          <!-- Mission 卡片 -->
          <article
            class="relative bg-[#1C1D1F] rounded-[24px] w-full lg:max-w-[582px] min-h-[280px] p-10 flex flex-col gap-3"
          >
            <div class="space-y-3">
              <h2 class="text-[28px] leading-[36px] font-bold text-white">
                Mission
              </h2>
              <p
                class="text-[14px] leading-[20px] text-[#C3C3C7] max-w-[490px]"
              >
                构建开放、透明的体育金融生态，与用户共建、共治、共享价值增长，让每个运动瞬间都可被捕捉并转化为收益。
              </p>
            </div>
            <div
              class="absolute right-10 bottom-10 w-[200px] h-[154px] rounded-lg bg-white/30 border border-white/10"
            />
          </article>
        </div>
      </section>
    </main>

    <!-- 底部 80px -->
    <footer class="h-20 bg-[#0D0C0F] flex items-center justify-center">
      <p class="text-[14px] leading-[20px] text-[#C3C3C7]">BestXX · SportsFi</p>
    </footer>
  </div>
</template>
