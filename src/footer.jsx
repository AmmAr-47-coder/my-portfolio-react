const links = [
  { href: "https://www.facebook.com/ammar.shabaan.104", icon: "fa-facebook-f", label: "Facebook", color: "#4065b1" },
  { href: "https://github.com/AmmAr-47-coder", icon: "fa-github", label: "GitHub", color: "#1c03ac" },
  { href: "https://t.me/AmmAr_9_11", icon: "fa-telegram", label: "Telegram", color: "#1c9cea" },
  { href: "https://wa.me/201018441798", icon: "fa-whatsapp", label: "WhatsApp", color: "#058f2e" },
];

function Footer() {
  return (
    <div>
      <div className="my-5" style={{ position: "absolute", width: "100%" }}>
        <footer
          className="text-center text-lg-start"
          style={{ backgroundColor: "rgb(13, 18, 32)" }}
        >
          <div className="container d-flex justify-content-center py-5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                className="btn btn-primary btn-lg btn-floating mx-2"
                style={{ backgroundColor: l.color }}
              >
                <i className={`fab ${l.icon}`}></i>
              </a>
            ))}
          </div>
          <div
            className="text-center text-white p-3"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
          >
            © {new Date().getFullYear()} Ammar. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Footer;
