class PosterLeft extends HTMLElement {
  constructor() {
    super();
    // 1. Shadow DOM cerrado al exterior
    this._shadow = this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const image = this.getAttribute("image") || "";

    this._shadow.innerHTML = `
      <style>
        /* ── Variables CSS con fallback a las del host ── */
        :host {
          display: block;
          width: 100%;
          height: 100%;
        }

        /* ── Part: poster (personalizable desde fuera) ── */
        .poster {
          background: var(--poster-bg, #f4c542);
          padding: 20px;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          position: relative;
          overflow: hidden;
          transform-style: preserve-3d;
          transition: transform 0.2s ease;
          animation: fadeInLeft 1s ease forwards;
        }

        /* ── Part: title ── */
        .title {
          text-align: center;
          margin-top: 20px;
        }

        /* ── Part: title-main ── */
        .main {
          background: var(--poster-title-main-bg, #2ec4c7);
          color: var(--poster-title-main-color, white);
          padding: 8px 12px;
          font-weight: 900;
          display: inline-block;
          animation: float 3s infinite;
          border-radius: 6px;
          position: relative;
          overflow: hidden;
        }

        /* ── Part: title-sub ── */
        .sub {
          background: var(--poster-title-sub-bg, #7b2cbf);
          color: var(--poster-title-sub-color, white);
          padding: 8px 12px;
          display: inline-block;
          animation: float 3s infinite 0.5s;
          border-radius: 6px;
          position: relative;
          overflow: hidden;
        }

        .main::after,
        .sub::after {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.6), transparent);
        }

        .main:hover::after,
        .sub:hover::after {
          animation: shine 0.6s;
        }

        /* ── Part: message ── */
        .message {
          text-align: center;
          margin-top: 40px;
          color: var(--poster-message-color, #6a0dad);
          font-weight: 500;
        }

        .message ::slotted(strong) {
          display: block;
          margin-top: 10px;
          font-size: 18px;
        }

        .message ::slotted(span) {
          animation: fadeText 2s ease-in-out infinite alternate;
        }

        /* ── Part: people ── */
        .people {
          position: absolute;
          bottom: 80px;
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .people img {
          width: 400px;
          transition: transform 0.3s ease;
          filter: drop-shadow(0 10px 10px rgba(0,0,0,0.2));
        }

        .people img:hover {
          transform: scale(1.1) translateY(-10px);
        }

        /* ── Animaciones ── */
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes float {
          0%   { transform: translateY(0); }
          50%  { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }
        @keyframes fadeText {
          from { opacity: 0.7; }
          to   { opacity: 1; }
        }
        @keyframes shine {
          100% { left: 100%; }
        }
      </style>

      <!-- part="poster" permite estilizar el contenedor desde fuera con ::part() -->
      <div class="poster" part="poster">

        <div class="title" part="title">
          <!-- Slot para el título principal -->
          <span class="main" part="title-main">
            <slot name="title-main">LA SEDE</slot>
          </span>
          <!-- Slot para el subtítulo -->
          <span class="sub" part="title-sub">
            <slot name="title-sub">TE ACOMPAÑA</slot>
          </span>
        </div>

        <div class="message" part="message">
          <!-- Slot para el texto del mensaje -->
          <slot name="message-text">
            <span>El respeto no se negocia</span>
          </slot>
          <!-- Slot para el texto destacado -->
          <slot name="message-strong">
            <strong>¡Pará ya de acosar!</strong>
          </slot>
        </div>

        <div class="people" part="people">
          <img src="${image}" alt="Persona ilustrativa" />
        </div>

      </div>
    `;

    const poster = this._shadow.querySelector(".poster");

    poster.addEventListener("mousemove", (e) => {
      const x = (e.offsetX / poster.offsetWidth - 0.5) * 8;
      const y = (e.offsetY / poster.offsetHeight - 0.5) * 8;
      poster.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    poster.addEventListener("mouseleave", () => {
      poster.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
}

customElements.define("poster-left", PosterLeft);
