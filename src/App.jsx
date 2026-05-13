import { useState, useEffect } from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = [
    "/images/unlocked1.jpg",
    "/images/unlocked2.avif",
    "/images/unlocked3.jpg",
  ];

  const C = {
    bg: "#0f1115",
    bgAlt: "#171b22",
    card: "#1d222c",
    border: "#2c3340",

    accent: "#f6b94f",
    accentDk: "#db9d32",

    text: "#ffffff",
    textMid: "#d0d5de",
    textMuted: "#9aa3b2",
    white: "#ffffff",
  };

  const F = {
    display: "'Poppins', sans-serif",
    body: "'Inter', sans-serif",
  };

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Poppins:wght@400;500;600;700&display=swap";

    document.head.appendChild(link);

    const style = document.createElement("style");

    style.textContent = `
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
      }

      body{
        background:${C.bg};
        color:${C.text};
        font-family:${F.body};
      }

      button{
        cursor:pointer;
        transition:.3s ease;
      }

      button:hover{
        transform:translateY(-2px);
      }

      @keyframes fadeUp{
        from{
          opacity:0;
          transform:translateY(30px);
        }
        to{
          opacity:1;
          transform:translateY(0);
        }
      }

      .fadeUp{
        animation:fadeUp .8s ease both;
      }
    `;

    document.head.appendChild(style);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const downloadFoodMenu = () => {
    const a = document.createElement("a");
    a.href = "/pdfs/menu1.pdf";
    a.download = "UnlockedCafe_Menu.pdf";
    a.click();
  };

  const downloadDrinksMenu = () => {
    const a = document.createElement("a");
    a.href = "/pdfs/drinks1.pdf";
    a.download = "UnlockedCafe_Drinks.pdf";
    a.click();
  };

  const NavBar = () => (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(15,17,21,.85)",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${C.border}`,
        padding: "0 32px",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          height: 78,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: F.display,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: ".04em",
            }}
          >
            UNLOCKED
          </div>

          <div
            style={{
              fontSize: 11,
              color: C.textMuted,
              letterSpacing: ".2em",
              textTransform: "uppercase",
            }}
          >
            Cafe & Cowork
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          <button
            onClick={() => setPage("home")}
            style={{
              background: "transparent",
              border: "none",
              color: C.white,
              fontSize: 12,
              letterSpacing: ".14em",
              textTransform: "uppercase",
            }}
          >
            Home
          </button>

          <button
            onClick={() => setPage("menu")}
            style={{
              background: C.accent,
              border: "none",
              color: "#111",
              padding: "12px 24px",
              borderRadius: 10,
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: ".12em",
              textTransform: "uppercase",
            }}
          >
            View Menu
          </button>
        </div>
      </div>
    </nav>
  );

  if (page === "home") {
    return (
      <div>
        <NavBar />

        <section
          style={{
            height: "100vh",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {slides.map((src, i) => (
            <img
              key={i}
              src={src}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: i === slideIdx ? 1 : 0,
                transition: "opacity 1s ease",
              }}
            />
          ))}

          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(0,0,0,.45), rgba(0,0,0,.7))",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 5,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              padding: "20px",
            }}
          >
            <div
              className="fadeUp"
              style={{
                border: "1px solid rgba(255,255,255,.2)",
                background: "rgba(255,255,255,.08)",
                padding: "12px 24px",
                borderRadius: 999,
                fontSize: 11,
                letterSpacing: ".25em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.8)",
              }}
            >
              Coffee • Workspace • Community
            </div>

            <h1
              className="fadeUp"
              style={{
                marginTop: 26,
                fontFamily: F.display,
                fontSize: "clamp(72px,12vw,150px)",
                fontWeight: 700,
                lineHeight: .9,
              }}
            >
              UNLOCKED
            </h1>

            <p
              className="fadeUp"
              style={{
                marginTop: 28,
                maxWidth: 720,
                lineHeight: 1.9,
                fontSize: 17,
                color: "rgba(255,255,255,.78)",
              }}
            >
              A modern cafe experience designed for creators, meetings,
              productivity, and memorable coffee moments.
            </p>

            <div
              style={{
                display: "flex",
                gap: 18,
                marginTop: 42,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <button
                onClick={() => setPage("menu")}
                style={{
                  background: C.accent,
                  border: "none",
                  color: "#111",
                  padding: "16px 34px",
                  borderRadius: 12,
                  fontWeight: 700,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                }}
              >
                Explore Menu
              </button>

              <button
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,.25)",
                  color: C.white,
                  padding: "16px 34px",
                  borderRadius: 12,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                }}
              >
                Book Workspace
              </button>
            </div>
          </div>
        </section>

        <section
          style={{
            padding: "110px 30px",
            background: C.bg,
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: 60,
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  color: C.accent,
                  fontSize: 12,
                  letterSpacing: ".25em",
                  textTransform: "uppercase",
                  marginBottom: 18,
                }}
              >
                About Us
              </div>

              <h2
                style={{
                  fontFamily: F.display,
                  fontSize: "clamp(44px,7vw,70px)",
                  lineHeight: 1.1,
                  marginBottom: 24,
                }}
              >
                Built for work,
                <br />
                coffee & conversations.
              </h2>

              <p
                style={{
                  color: C.textMuted,
                  lineHeight: 1.9,
                  fontSize: 16,
                }}
              >
                Unlocked Cafe blends stylish interiors, collaborative workspaces,
                handcrafted beverages, and delicious food into one vibrant urban
                destination.
              </p>
            </div>

            <img
              src="/images/unlocked2.avif"
              style={{
                width: "100%",
                borderRadius: 24,
                objectFit: "cover",
                border: `1px solid ${C.border}`,
              }}
            />
          </div>
        </section>

        <section
          style={{
            padding: "90px 30px",
            background: C.bgAlt,
            borderTop: `1px solid ${C.border}`,
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
              gap: 24,
            }}
          >
            {[
              [
                "Specialty Coffee",
                "Fresh brews, signature drinks and handcrafted cafe favourites.",
              ],
              [
                "Coworking Space",
                "Comfortable seating and productive spaces for creators and teams.",
              ],
              [
                "Modern Ambience",
                "Industrial interiors with warm lighting and vibrant energy.",
              ],
            ].map(([title, desc]) => (
              <div
                key={title}
                style={{
                  background: C.card,
                  padding: 32,
                  borderRadius: 20,
                  border: `1px solid ${C.border}`,
                }}
              >
                <h3
                  style={{
                    fontFamily: F.display,
                    fontSize: 30,
                    marginBottom: 14,
                  }}
                >
                  {title}
                </h3>

                <p
                  style={{
                    color: C.textMuted,
                    lineHeight: 1.8,
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
      }}
    >
      <NavBar />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          paddingTop: 140,
          paddingInline: 24,
          paddingBottom: 100,
        }}
      >
        <div style={{ marginBottom: 50 }}>
          <div
            style={{
              color: C.accent,
              fontSize: 12,
              letterSpacing: ".24em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            Unlocked Cafe
          </div>

          <h1
            style={{
              fontFamily: F.display,
              fontSize: "clamp(54px,9vw,92px)",
              lineHeight: 1,
            }}
          >
            Menu
          </h1>

          <p
            style={{
              marginTop: 16,
              color: C.textMuted,
              fontSize: 16,
            }}
          >
            Explore food, drinks and signature cafe specials.
          </p>
        </div>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 24,
            padding: 40,
            marginBottom: 28,
          }}
        >
          <h2
            style={{
              fontFamily: F.display,
              fontSize: 44,
              marginBottom: 12,
            }}
          >
            Food Menu
          </h2>

          <p
            style={{
              color: C.textMuted,
              lineHeight: 1.8,
              marginBottom: 26,
            }}
          >
            Browse the complete food offerings from Unlocked Cafe.
          </p>

          <button
            onClick={downloadFoodMenu}
            style={{
              background: C.accent,
              border: "none",
              color: "#111",
              padding: "16px 34px",
              borderRadius: 12,
              fontWeight: 700,
              letterSpacing: ".1em",
              textTransform: "uppercase",
            }}
          >
            Download Food Menu
          </button>
        </div>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 24,
            padding: 40,
          }}
        >
          <h2
            style={{
              fontFamily: F.display,
              fontSize: 44,
              marginBottom: 12,
            }}
          >
            Drinks Menu
          </h2>

          <p
            style={{
              color: C.textMuted,
              lineHeight: 1.8,
              marginBottom: 26,
            }}
          >
            Signature coffees, beverages and refreshing drinks.
          </p>

          <button
            onClick={downloadDrinksMenu}
            style={{
              background: C.accent,
              border: "none",
              color: "#111",
              padding: "16px 34px",
              borderRadius: 12,
              fontWeight: 700,
              letterSpacing: ".1em",
              textTransform: "uppercase",
            }}
          >
            Download Drinks Menu
          </button>
        </div>
      </div>
    </div>
  );
}
