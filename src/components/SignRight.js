class SignRight extends HTMLElement {
  constructor() {
    super();
    // 1. Shadow DOM
    this._shadow = this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this._shadow.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          height: 100%;
        }

        /* ── Part: sign ── */
        .sign {
          background: linear-gradient(
            180deg,
            var(--sign-bg-top, #0d3b66),
            var(--sign-bg-bottom, #0a2a4a)
          );
          color: white;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: center;
          transform-style: preserve-3d;
          transition: transform 0.2s ease;
          animation: fadeInRight 1s ease forwards;
          overflow: hidden;
        }

        /* ── Part: list ── */
        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        /* ── Part: item (cada li sloteado) ── */
        ::slotted(li) {
          padding: 20px;
          border-bottom: 1px solid var(--sign-border-color, rgba(255,255,255,0.3));
          display: flex;
          justify-content: space-between;
          transition: all 0.3s ease;
          cursor: pointer;
          color: white;
          list-style: none;
          position: relative;
          overflow: hidden;
        }

        ::slotted(li:hover) {
          background: var(--sign-item-hover-bg, #1a5fa0);
          transform: translateX(10px) scale(1.02);
          padding-left: 28px;
        }

        /* ── Part: footer ── */
        .footer {
          text-align: center;
          margin-top: 20px;
          font-size: 30px;
          background: var(--sign-footer-bg, #e5e5e5);
          color: var(--sign-footer-color, #0d3b66);
          padding: 10px;
          font-weight: bold;
        }

        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(50px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      </style>

      <!-- part="sign" para personalizar el contenedor desde fuera -->
      <div class="sign" part="sign">

        <!-- Slot múltiple para los items de la lista -->
        <ul part="list">
          <slot name="item"></slot>
        </ul>

        <!-- Part: footer + slot para el texto del pie -->
        <div class="footer" part="footer">
          <slot name="footer">UCR</slot>
        </div>

      </div>
    `;

    const sign = this._shadow.querySelector(".sign");

    sign.addEventListener("mousemove", (e) => {
      const x = (e.offsetX / sign.offsetWidth - 0.5) * 8;
      const y = (e.offsetY / sign.offsetHeight - 0.5) * 8;
      sign.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    sign.addEventListener("mouseleave", () => {
      sign.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
}

customElements.define("sign-right", SignRight);
