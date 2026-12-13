<template>
  <div class="downloads" dir="rtl">
    <div class="downloads-header">
      <div class="header-icon">📥</div>
      <h1>מרכז ההורדות</h1>
      <p>כל הקבצים והתוכנות זמינים להורדה במקום אחד</p>
    </div>

    <div class="downloads-container">

      <div class="security-notice">
        <div>
         <p style= "text-align: right; font-size: 10px; direction: rtl;">
                 אם הדפדפן מציג הודעת אבטחה במהלך ההורדה,
                  ללחוץ מידע נוסף, הפעל בכל מקרה
                 באנגלית
                
         </p>
          <div class="security-steps">
            <span>More info</span>
            <span class="arrow">---<</span>
            <span>Run anyway</span>
          </div>
        </div>
      </div>

      <div class="download-card">
        <div class="file-icon">📦</div>

        <div class="file-info">
          <h2>תוכנית סוף שנה 2027</h2>
          <p>קובץ דחוס ZIP</p>
        </div>

        <a
          href="/downloads/2027.zip"
          download
          class="download-button"
        >
          <span>⬇</span>
          להורדת הקובץ
        </a>
      </div>

    </div>

    <div class="downloads-footer">
      כל הזכויות שמורות © 2027
    </div>
  </div>
</template>

<style scoped>
.downloads {
  min-height: 100vh;
  padding: 60px 20px;
  background: linear-gradient(135deg, #eef2ff, #f8fafc);
  font-family: Arial, sans-serif;
  color: #1e293b;
}

.downloads-header {
  text-align: center;
  margin-bottom: 45px;
}

.header-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.downloads-header h1 {
  font-size: 34px;
  margin: 0 0 12px;
  color: #1e3a8a;
}

.downloads-header p {
  color: #64748b;
  font-size: 16px;
}

.downloads-container {
  max-width: 750px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.security-notice {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  background: #fff8e7;
  border: 1px solid #f5d58b;
  border-radius: 14px;
  padding: 22px;
}

.notice-icon {
  font-size: 30px;
}

.security-notice h3 {
  margin: 0 0 10px;
  color: #92400e;
}

.security-notice p {
  margin: 0 0 15px;
  color: #78350f;
  line-height: 1.6;
}

.security-steps {
  display: flex;
  align-items: center;
  gap: 12px;
  direction: ltr;
  font-weight: bold;
  color: #1d4ed8;
}

.security-steps span:not(.arrow) {
  background: #fff;
  border: 1px solid #dbeafe;
  padding: 7px 13px;
  border-radius: 7px;
}

.arrow {
  color: #64748b;
}

.download-card {
  display: flex;
  align-items: center;
  gap: 20px;
  background: white;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(15, 23, 42, 0.07);
  border: 1px solid #e2e8f0;
  transition: 0.25s;
}

.download-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
}

.file-icon {
  font-size: 42px;
  background: #eff6ff;
  padding: 15px;
  border-radius: 12px;
}

.file-info {
  flex: 1;
}

.file-info h2 {
  margin: 0 0 8px;
  font-size: 20px;
}

.file-info p {
  margin: 0;
  color: #64748b;
}

.download-button {
  text-decoration: none;
  background: #2563eb;
  color: white;
  padding: 13px 22px;
  border-radius: 9px;
  font-weight: bold;
  white-space: nowrap;
  transition: 0.2s;
}

.download-button:hover {
  background: #1d4ed8;
  transform: scale(1.04);
}

.downloads-footer {
  text-align: center;
  margin-top: 55px;
  color: #94a3b8;
  font-size: 13px;
}

@media (max-width: 600px) {
  .downloads {
    padding: 35px 15px;
  }

  .download-card {
    flex-direction: column;
    text-align: center;
  }

  .download-button {
    width: 100%;
    box-sizing: border-box;
    text-align: center;
  }

  .security-notice {
    padding: 16px;
  }

  .downloads-header h1 {
    font-size: 28px;
  }
}
</style>


<script>
export default {
  name: 'Downloads',
  data() {

  },
  created() {

  }
  // props: {
  //   msg: String
  // }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.downloads {
  text-align: center;
  flex-grow: 1;
}

.explain {
  padding: 20px;
}

h1 {
  margin: 1.5% 0;
}

p {
  margin: 1.5% 0;
}

mark {
  padding: 0 5px;
  background-color: rgb(113, 167, 236);
}

.downloads-container {
  color: rgb(31, 3, 107);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
  gap: 15px;
  justify-content: space-around;
}

.downloads-container div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 25%;
}

a {
  cursor: pointer;
  border: none;
  padding: 3px 5px;
  background-color: rgb(195, 43, 226);
  color: white;
  text-decoration: none;
}

a:hover {
  background: linear-gradient(#64a7e6, #e764e7);
}

img {
  width: 350px;
  min-width: 30%;
}

@media only screen and (max-width: 450px) {
  .downloads {
    font-size: 1rem;
  }

  .downloads-container div {
    width: 70%;
  }

  h1 {
    font-size: 1.5rem;
  }
}
</style>
