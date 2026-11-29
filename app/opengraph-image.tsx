
import { ImageResponse } from "next/og";

export const alt =
    "NOVA Language School — Novas línguas. Novas possibilidades.";

export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    position: "relative",
                    overflow: "hidden",
                    background: "#F5F7FC",
                    fontFamily: "Arial",
                }}
            >
                {/* Background decoration */}
                <div
                    style={{
                        position: "absolute",
                        width: 500,
                        height: 500,
                        borderRadius: "50%",
                        background: "#B7A8FF",
                        opacity: 0.12,
                        top: -300,
                        left: 400,
                        display: "flex",
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        width: 400,
                        height: 400,
                        borderRadius: "50%",
                        background: "#536DFE",
                        opacity: 0.07,
                        bottom: -280,
                        left: -100,
                        display: "flex",
                    }}
                />

                {/* Main layout */}
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        padding: "55px 65px",
                        position: "relative",
                    }}
                >
                    {/* Brand */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 13,
                            }}
                        >
                            {/* NOVA symbol */}
                            <div
                                style={{
                                    width: 43,
                                    height: 43,
                                    borderRadius: 13,
                                    background: "#202B52",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#FFFFFF",
                                    fontSize: 27,
                                    fontWeight: 700,
                                    position: "relative",
                                }}
                            >
                                N
                                <div
                                    style={{
                                        position: "absolute",
                                        top: -5,
                                        right: -5,
                                        color: "#B7A8FF",
                                        fontSize: 17,
                                        display: "flex",
                                    }}
                                >
                                    ✦
                                </div>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: 27,
                                        fontWeight: 800,
                                        letterSpacing: 3,
                                        color: "#202B52",
                                        lineHeight: 1,
                                    }}
                                >
                                    NOVA.
                                </span>

                                <span
                                    style={{
                                        marginTop: 5,
                                        fontSize: 9,
                                        fontWeight: 700,
                                        letterSpacing: 3,
                                        color: "#536DFE",
                                    }}
                                >
                                    LANGUAGE SCHOOL
                                </span>
                            </div>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 9,
                                border: "1px solid #DDE2F2",
                                borderRadius: 30,
                                padding: "10px 17px",
                                color: "#536DFE",
                                fontSize: 12,
                                fontWeight: 700,
                                letterSpacing: 1,
                            }}
                        >
                            <div
                                style={{
                                    width: 7,
                                    height: 7,
                                    borderRadius: 50,
                                    background: "#536DFE",
                                    display: "flex",
                                }}
                            />
                            APRENDA NO SEU RITMO
                        </div>
                    </div>

                    {/* Content */}
                    <div
                        style={{
                            display: "flex",
                            flex: 1,
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginTop: 25,
                        }}
                    >
                        {/* Left content */}
                        <div
                            style={{
                                width: 650,
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: 17,
                                    fontWeight: 700,
                                    letterSpacing: 3,
                                    color: "#536DFE",
                                    marginBottom: 20,
                                    display: "flex",
                                }}
                            >
                                DESCUBRA NOVAS POSSIBILIDADES
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    fontSize: 59,
                                    fontWeight: 800,
                                    lineHeight: 1.08,
                                    letterSpacing: -2.5,
                                    color: "#202B52",
                                }}
                            >
                                <span>O idioma que você</span>
                                <span>quer falar.</span>
                                <span
                                    style={{
                                        color: "#536DFE",
                                        marginTop: 5,
                                    }}
                                >
                                    A confiança para usar.
                                </span>
                            </div>

                            <div
                                style={{
                                    marginTop: 23,
                                    maxWidth: 560,
                                    fontSize: 19,
                                    lineHeight: 1.5,
                                    color: "#66708B",
                                    display: "flex",
                                }}
                            >
                                Aprenda com aulas individuais, acompanhamento
                                próximo e uma experiência feita para você.
                            </div>

                            {/* Bottom call to action */}
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 15,
                                    marginTop: 30,
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        padding: "14px 23px",
                                        borderRadius: 30,
                                        background: "#536DFE",
                                        color: "#FFFFFF",
                                        fontSize: 15,
                                        fontWeight: 700,
                                    }}
                                >
                                    Agende sua aula experimental
                                </div>

                                <span
                                    style={{
                                        fontSize: 13,
                                        color: "#8991A8",
                                    }}
                                >
                                    Novas línguas. Novas possibilidades.
                                </span>
                            </div>
                        </div>

                        {/* Right visual */}
                        <div
                            style={{
                                width: 350,
                                height: 370,
                                borderRadius: 35,
                                background:
                                    "linear-gradient(145deg, #293967 0%, #202B52 65%, #151F43 100%)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative",
                                overflow: "hidden",
                                marginLeft: 20,
                            }}
                        >
                            {/* Decorative circles */}
                            <div
                                style={{
                                    position: "absolute",
                                    width: 290,
                                    height: 290,
                                    border: "1px solid rgba(183,168,255,0.25)",
                                    borderRadius: "50%",
                                    display: "flex",
                                }}
                            />

                            <div
                                style={{
                                    position: "absolute",
                                    width: 220,
                                    height: 220,
                                    border: "1px solid rgba(255,255,255,0.12)",
                                    borderRadius: "50%",
                                    display: "flex",
                                }}
                            />

                            <div
                                style={{
                                    position: "absolute",
                                    width: 160,
                                    height: 160,
                                    borderRadius: "50%",
                                    background: "#536DFE",
                                    opacity: 0.2,
                                    filter: "blur(35px)",
                                    top: 15,
                                    right: -35,
                                    display: "flex",
                                }}
                            />

                            <div
                                style={{
                                    position: "absolute",
                                    width: 130,
                                    height: 130,
                                    borderRadius: "50%",
                                    background: "#B7A8FF",
                                    opacity: 0.18,
                                    filter: "blur(35px)",
                                    bottom: 10,
                                    left: -25,
                                    display: "flex",
                                }}
                            />

                            {/* Main symbol */}
                            <div
                                style={{
                                    position: "relative",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#FFFFFF",
                                    fontSize: 205,
                                    fontWeight: 800,
                                    letterSpacing: -15,
                                }}
                            >
                                N

                                <div
                                    style={{
                                        position: "absolute",
                                        top: 2,
                                        right: -22,
                                        fontSize: 47,
                                        color: "#B7A8FF",
                                        display: "flex",
                                    }}
                                >
                                    ✦
                                </div>
                            </div>

                            {/* Bottom label */}
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: 27,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                }}
                            >
                                <span
                                    style={{
                                        color: "#FFFFFF",
                                        fontSize: 17,
                                        fontWeight: 700,
                                        letterSpacing: 4,
                                    }}
                                >
                                    NOVA
                                </span>

                                <span
                                    style={{
                                        color: "rgba(255,255,255,0.5)",
                                        fontSize: 9,
                                        fontWeight: 600,
                                        letterSpacing: 3,
                                        marginTop: 6,
                                    }}
                                >
                                    LANGUAGE SCHOOL
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            borderTop: "1px solid #E0E5F1",
                            paddingTop: 17,
                        }}
                    >
                        <span
                            style={{
                                color: "#8991A8",
                                fontSize: 11,
                                letterSpacing: 2,
                                fontWeight: 600,
                            }}
                        >
                            UM IDIOMA DE CADA VEZ.
                        </span>

                        <span
                            style={{
                                color: "#536DFE",
                                fontSize: 11,
                                letterSpacing: 2,
                                fontWeight: 700,
                            }}
                        >
                            UM MUNDO DE POSSIBILIDADES.
                        </span>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
