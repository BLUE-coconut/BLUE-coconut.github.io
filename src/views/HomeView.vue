<template>
  <div class="page-shell profile-card">
    <section class="profile">
      <div class="identity">
        <p class="eyebrow">AI Research Student <span>·</span> ENFJ</p>
        <h1 class="head page-title">HaoLan <em>He</em> <span lang="zh">何昊蓝</span></h1>
        <div class="schools">
          <a href="https://www.cs.zju.edu.cn/" rel="noopener" target="_blank"
            >Zhejiang University <span>浙江大学</span> ↗</a
          >
          <a href="https://www.cst.zju.edu.cn/" rel="noopener" target="_blank"
            >College of Software <span>软件学院</span> ↗</a
          >
        </div>
      </div>

      <div class="sidebar-image">
        <img
          src="/images/myphoto.jpg"
          srcset="/images/portrait.webp 900w"
          sizes="(max-width: 700px) 36vw, 290px"
          width="3840"
          height="5760"
          alt="何昊蓝"
        />
      </div>
      <div class="introduction">
        <p>
          I graduated from Hangzhou Dianzi University with a degree in Intelligent Science and
          Technology, ranking <b>#1</b> in my major and securing a recommended place at Zhejiang
          University.
        </p>
        <p>
          Currently, I am a graduate student in Artificial Intelligence at the
          <b>College of Software, Zhejiang University</b>. My research focuses on
          <b>AI Agent</b> and <b>HCI</b>, with additional interests in <b>CV</b> and
          <b>AR&amp;VR</b>.
        </p>
        <div class="contacts">
          <a href="mailto:haolanhe@hdu.edu.cn"
            ><img src="/icons/email.png" alt="" />haolanhe@hdu.edu.cn</a
          >
          <a href="https://github.com/BLUE-coconut"><img src="/icons/github.png" alt="" />GitHub</a>
          <a href="https://gitee.com/bluecoconut"><img src="/icons/gitee.png" alt="" />Gitee</a>
          <button
            disabled
            title="Feishu contact unavailable"
            aria-label="Feishu contact unavailable"
          >
            <img src="/icons/feishu.png" alt="" />Feishu
          </button>
        </div>
      </div>
    </section>
    <section class="outlook">
      <p>
        I always aspire to
        <q>build valuable, warm products and technologies that truly serve people.</q>
      </p>
      <img src="/images/west-lake.webp" width="2172" height="724" alt="杭州西湖蓝色版画" />
    </section>
    <address>
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      <span>
        <span lang="zh-CN">浙江大学西溪校区 · 艺术与考古图像数据实验室</span><br />
        Xixi Campus, Zhejiang University, 148 Tianmushan Road, Xihu District, Hangzhou 310028, China
      </span>
    </address>
  </div>
</template>

<style scoped>
.profile {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 30%;
  align-items: center;
  column-gap: 8%;
  row-gap: 28px;
  padding: 32px 0 48px;
}
.identity {
  align-self: end;
}
.head {
  font-size: clamp(60px, 7vw, 96px);
  margin: 16px 0 18px;
  line-height: 1;
}
.head span {
  display: inline-block;
  vertical-align: middle;
  font-size: 0.39em;
  font-weight: 600;
  letter-spacing: 0.12em;
  margin-left: 0.35em;
}
.schools,
.contacts,
.contacts a,
.contacts button,
address {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
.schools {
  gap: 6px 26px;
  font-size: 16px;
  font-weight: 500;
}
.schools span {
  font-size: 0.86em;
  margin-inline: 3px;
}
.profile a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}
.introduction {
  align-self: start;
  font-size: 17px;
  line-height: 1.8;
}
.introduction p + p {
  margin-top: 14px;
}
.introduction b {
  color: var(--brand-primary-dark);
  font-weight: 600;
}
.sidebar-image {
  justify-self: center;
  grid-column: 2;
  grid-row: 1/3;
  width: min(100%, 300px);
  padding: 8px;
  border: 1px solid var(--border);
}
.sidebar-image img {
  width: 100%;
}
.contacts {
  gap: 0 24px;
  margin-top: 20px;
}
.contacts a,
.contacts button {
  font-size: 15px;
  color: var(--text-primary);
  padding: 6px 0;
  min-height: 42px;
  border: none;
  background: none;
  gap: 8px;
}
.contacts a:hover {
  color: var(--brand-primary);
}
.contacts img {
  width: 21px;
  height: 21px;
  object-fit: contain;
}
.outlook {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 5%;
  align-items: center;
  padding: 28px 0;
  border-block: 1px solid var(--border);
}
.outlook p {
  font: clamp(25px, 2.4vw, 34px) / 1.35 var(--journal-serif);
  text-wrap: pretty;
}
.outlook q {
  color: var(--brand-primary);
  font-style: italic;
}
.outlook img {
  mix-blend-mode: multiply;
}
address {
  flex-wrap: nowrap;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  color: var(--text-secondary);
  font-style: normal;
  margin-top: 20px;
}
address svg {
  flex: none;
  color: var(--brand-primary);
}
@media (max-width: 960px) {
  .profile {
    column-gap: 5%;
    padding: 20px 0 32px;
    row-gap: 18px;
  }
  .introduction {
    font-size: 16px;
  }
  .contacts {
    column-gap: 16px;
  }
  .schools {
    flex-direction: column;
    align-items: flex-start;
    font-size: 15px;
  }
  .head {
    font-size: 6.6vw;
  }
}
@media (max-width: 700px) {
  .profile {
    grid-template-columns: minmax(0, 1fr) 30%;
    column-gap: 3%;
    padding: 12px 0 22px;
  }
  .identity {
    align-self: center;
  }
  .head {
    font-size: 8.5vw;
    margin: 12px 0 14px;
  }
  .head span {
    margin-left: 0;
    font-size: 0.46em;
  }
  .eyebrow {
    letter-spacing: 0;
    gap: 4px;
    font-size: clamp(10px, 3.2vw, 13px);
  }
  .eyebrow::before {
    width: 12px;
  }
  .sidebar-image {
    padding: 4px;
    grid-row: 1;
  }
  .schools {
    font-size: clamp(11px, 3.2vw, 15px);
    gap: 3px;
  }
  .introduction {
    grid-column: 1/-1;
  }
  .contacts {
    margin-top: 14px;
    column-gap: 18px;
  }
  .contacts a:first-child {
    width: 100%;
  }
  .outlook {
    grid-template-columns: 1fr;
    gap: 18px;
    padding: 22px 0;
  }
  .outlook p {
    font-size: clamp(23px, 5vw, 29px);
  }
}
</style>
