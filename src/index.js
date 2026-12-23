export default {
  async fetch(request) {
    const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="GP Innovation - Solusi teknologi digital, AI dan otomatisasi masa depan.">
<title>GP Innovation | Technology for Tomorrow</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #080d19;
  color: #ffffff;
  line-height: 1.7;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 8%;
  border-bottom: 1px solid #1c2a40;
}

.logo {
  font-size: 25px;
  font-weight: bold;
  color: #58c8ff;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 25px;
}

.hero {
  min-height: 75vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 70px 20px;
  background: radial-gradient(
    circle at center,
    #123b60 0%,
    #080d19 70%
  );
}

.hero h1 {
  font-size: clamp(38px, 7vw, 70px);
  line-height: 1.2;
  margin-bottom: 25px;
}

.hero h1 span {
  color: #58c8ff;
}

.hero p {
  max-width: 700px;
  color: #b7c7d9;
  font-size: 18px;
  margin-bottom: 35px;
}

.button {
  display: inline-block;
  background: #168bd0;
  color: white;
  padding: 13px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
}

section {
  padding: 75px 8%;
  text-align: center;
}

section h2 {
  font-size: 32px;
  margin-bottom: 20px;
}

.subtitle {
  color: #a8bacd;
  max-width: 700px;
  margin: auto;
}

.services {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 22px;
  margin-top: 40px;
}

.card {
  background: #101d30;
  border: 1px solid #203b59;
  border-radius: 14px;
  padding: 30px 20px;
}

.card h3 {
  color: #58c8ff;
  margin-bottom: 12px;
}

.card p {
  color: #b7c7d9;
}

.about {
  background: #0c1524;
}

footer {
  padding: 30px 15px;
  text-align: center;
  border-top: 1px solid #203047;
  color: #8fa5bd;
}

@media(max-width:600px) {
  nav {
    padding: 18px 5%;
  }

  nav a {
    margin-left: 10px;
    font-size: 13px;
  }
}
</style>
</head>

<body>

<nav>
  <div class="logo">GP INNOVATION</div>
  <div>
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#services">Services</a>
  </div>
</nav>

<header class="hero" id="home">
  <h1>Innovating Today,<br>
  <span>Building Tomorrow.</span></h1>

  <p>
    Menghadirkan inovasi teknologi digital,
    Artificial Intelligence, dan otomatisasi
    untuk membangun masa depan yang lebih cerdas.
  </p>

  <a href="#services" class="button">
    Explore Innovation
  </a>
</header>

<section class="about" id="about">
  <h2>About GP Innovation</h2>

  <p class="subtitle">
    GP Innovation adalah platform inovasi teknologi
    yang berfokus pada pengembangan solusi digital,
    kecerdasan buatan (AI), otomatisasi, dan teknologi
    masa depan. Kami mengubah ide dan kreativitas
    menjadi solusi inovatif untuk ekosistem digital
    yang lebih cerdas, efisien, dan modern.
  </p>
</section>

<section id="services">
  <h2>Our Innovation</h2>

  <p class="subtitle">
    Teknologi untuk membuka peluang baru.
  </p>

  <div class="services">

    <div class="card">
      <h3>Artificial Intelligence</h3>
      <p>
        Pengembangan solusi berbasis AI
        untuk mendukung produktivitas.
      </p>
    </div>

    <div class="card">
      <h3>Digital Solutions</h3>
      <p>
        Membangun platform dan ekosistem
        digital yang modern.
      </p>
    </div>

    <div class="card">
      <h3>Automation</h3>
      <p>
        Mengembangkan sistem otomatisasi
        untuk efisiensi pekerjaan.
      </p>
    </div>

    <div class="card">
      <h3>Future Technology</h3>
      <p>
        Mengeksplorasi teknologi baru
        untuk inovasi masa depan.
      </p>
    </div>

  </div>
</section>

<footer>
  <p>© 2026 GP Innovation. All Rights Reserved.</p>
  <p>Technology • Innovation • Future</p>
</footer>

</body>
</html>`;

    return new Response(html, {
      headers: {
        "content-type": "text/html;charset=UTF-8"
      }
    });
  }
};
