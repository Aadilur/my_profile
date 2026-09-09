#!/usr/bin/env python3
"""Generate the public, ATS-friendly PDF version of Md. Adilur Rashid's CV."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.platypus import (
    Image,
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "MD_Adilur_Rashid_CV.pdf"
PROFILE_IMAGE = ROOT / "private-screenshots" / "original-public" / "adil_rounded_border.png"
PORTFOLIO_URL = "https://adils-portfolio.web.app/"

NAVY = colors.HexColor("#101828")
BLUE = colors.HexColor("#2563EB")
TEXT = colors.HexColor("#344054")
MUTED = colors.HexColor("#667085")
LINE = colors.HexColor("#D0D5DD")
PALE_BLUE = colors.HexColor("#EFF6FF")
PALE_GRAY = colors.HexColor("#F8FAFC")
WHITE = colors.white


def styles():
    base = getSampleStyleSheet()
    return {
        "name": ParagraphStyle(
            "Name", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=23, leading=25, textColor=NAVY, spaceAfter=3,
        ),
        "role": ParagraphStyle(
            "Role", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=10.5, leading=13, textColor=BLUE, spaceAfter=7,
        ),
        "contact": ParagraphStyle(
            "Contact", parent=base["Normal"], fontName="Helvetica",
            fontSize=7.8, leading=12, textColor=TEXT,
        ),
        "section": ParagraphStyle(
            "Section", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=10, leading=12, textColor=BLUE, spaceBefore=3, spaceAfter=6,
        ),
        "body": ParagraphStyle(
            "Body", parent=base["Normal"], fontName="Helvetica",
            fontSize=9.5, leading=13.5, textColor=TEXT, alignment=TA_LEFT,
        ),
        "body_small": ParagraphStyle(
            "BodySmall", parent=base["Normal"], fontName="Helvetica",
            fontSize=7.8, leading=10.8, textColor=TEXT,
        ),
        "job": ParagraphStyle(
            "Job", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=9.5, leading=12, textColor=NAVY,
        ),
        "meta": ParagraphStyle(
            "Meta", parent=base["Normal"], fontName="Helvetica",
            fontSize=7.8, leading=10.5, textColor=MUTED,
        ),
        "bullet": ParagraphStyle(
            "Bullet", parent=base["Normal"], fontName="Helvetica",
            fontSize=9.3, leading=13, textColor=TEXT,
            leftIndent=10, firstLineIndent=-7, spaceAfter=2.8,
        ),
        "metric": ParagraphStyle(
            "Metric", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=13, leading=15, textColor=NAVY,
        ),
        "metric_label": ParagraphStyle(
            "MetricLabel", parent=base["Normal"], fontName="Helvetica",
            fontSize=7.1, leading=9.2, textColor=MUTED,
        ),
        "product": ParagraphStyle(
            "Product", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=8.8, leading=11, textColor=NAVY,
        ),
        "reference": ParagraphStyle(
            "Reference", parent=base["Normal"], fontName="Helvetica",
            fontSize=7.7, leading=10.5, textColor=TEXT,
        ),
        "portfolio_title": ParagraphStyle(
            "PortfolioTitle", parent=base["Normal"], fontName="Helvetica-Bold",
            fontSize=10.5, leading=14, textColor=WHITE,
        ),
        "portfolio_detail": ParagraphStyle(
            "PortfolioDetail", parent=base["Normal"], fontName="Helvetica",
            fontSize=8.2, leading=12, textColor=colors.HexColor("#DBEAFE"),
        ),
    }


S = styles()


def link(url: str, label: str) -> str:
    return f'<link href="{url}" color="#2563EB">{label}</link>'


def section(title: str):
    return KeepTogether([
        Spacer(1, 3),
        Paragraph(title.upper(), S["section"]),
        Table([[""]], colWidths=[168 * mm], rowHeights=[0.5], hAlign="LEFT", style=TableStyle([
            ("BACKGROUND", (0, 0), (-1, -1), BLUE),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ])),
        Spacer(1, 6),
    ])


def bullet(text: str):
    return Paragraph(f"- {text}", S["bullet"])


def metric(value: str, label_text: str):
    return [Paragraph(value, S["metric"]), Paragraph(label_text, S["metric_label"])]


def metric_table():
    data = [
        [metric("US$1.1 million", "international funding raise I helped secure at Fashol"),
         metric("In-house ERP", "supply chain system designed for Fashol")],
        [metric("35,000+", "phone-verified Jogaan and Banijjo installs"),
         metric("Android + iOS", "Hyperfarm shipped to both major app stores")],
    ]
    table = Table(data, colWidths=[84 * mm, 84 * mm], hAlign="LEFT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), PALE_GRAY),
        ("BOX", (0, 0), (-1, -1), 0.5, LINE),
        ("INNERGRID", (0, 0), (-1, -1), 0.5, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
    ]))
    return table


def header():
    details = "<br/>".join([
        f'{link("mailto:adolrashid73@gmail.com", "adolrashid73@gmail.com")}  |  +880 1874 427853',
        f'{link("https://www.linkedin.com/in/md-adilur-rashid-418a96171/", "linkedin.com/in/md-adilur-rashid")}  |  {link("https://github.com/Aadilur", "github.com/Aadilur")}',
        "Dhamrai, Dhaka, Bangladesh",
    ])
    left = [
        Paragraph("Md. Adilur Rashid", S["name"]),
        Paragraph("USER EXPERIENCE ENGINEER & PRODUCT BUILDER", S["role"]),
        Paragraph(details, S["contact"]),
    ]
    photo = Image(str(PROFILE_IMAGE), width=27 * mm, height=27 * mm)
    table = Table([[left, photo]], colWidths=[145 * mm, 28 * mm], hAlign="LEFT")
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ALIGN", (1, 0), (1, 0), "RIGHT"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    return table


def portfolio_invitation():
    qr = QrCodeWidget(PORTFOLIO_URL, barLevel="M")
    x0, y0, x1, y1 = qr.getBounds()
    qr_size = 22 * mm
    drawing = Drawing(qr_size, qr_size, transform=[qr_size / (x1 - x0), 0, 0, qr_size / (y1 - y0), 0, 0])
    drawing.add(qr)
    label = [
        Paragraph(f'<link href="{PORTFOLIO_URL}" color="#FFFFFF">See the work behind this CV</link>', S["portfolio_title"]),
        Spacer(1, 3),
        Paragraph("ERP screens, mobile products, and the thinking behind the work.", S["portfolio_detail"]),
        Spacer(1, 3),
        Paragraph(f'<link href="{PORTFOLIO_URL}" color="#FFFFFF"><b>adils-portfolio.web.app</b></link>  |  Click or scan', S["portfolio_detail"]),
    ]
    qr_cell = Table([[drawing]], colWidths=[qr_size + 4], style=TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), WHITE),
        ("LEFTPADDING", (0, 0), (-1, -1), 2), ("RIGHTPADDING", (0, 0), (-1, -1), 2),
        ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    return Table([[label, qr_cell]], colWidths=[137 * mm, 31 * mm], hAlign="LEFT", style=TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), NAVY),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10),
        ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
    ]))


def on_page(canvas, doc):
    canvas.saveState()
    width, _ = A4
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.4)
    canvas.line(doc.leftMargin, 13 * mm, width - doc.rightMargin, 13 * mm)
    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(MUTED)
    canvas.drawString(doc.leftMargin, 8.5 * mm, "Md. Adilur Rashid | adils-portfolio.web.app")
    canvas.linkURL(PORTFOLIO_URL, (doc.leftMargin, 7 * mm, doc.leftMargin + 77 * mm, 12 * mm), relative=0, thickness=0)
    canvas.drawRightString(width - doc.rightMargin, 8.5 * mm, f"Page {doc.page}")
    canvas.restoreState()


def build_story():
    story = [header(), Spacer(1, 12), portfolio_invitation(), Spacer(1, 9), section("Professional Summary")]
    story.append(Paragraph(
        "UX engineer and product builder with 3+ years at Fashol. Designed the company's in-house "
        "ERP, worked with major grocery retailers' ERP teams, and helped deliver mobile apps for "
        "farmers and sellers. My work spans user research, interface design, development, and release. "
        "I am particularly interested in products that support women's independence and access to work.", S["body"]))
    story += [Spacer(1, 10), section("Selected Contributions"), metric_table(), Spacer(1, 10), section("Experience")]
    story += [Paragraph("User Experience Engineer | Fashol Dotcom Limited", S["job"]),
              Paragraph("July 2023 - Present | Dhaka, Bangladesh | Joined as a UI/UX Designer", S["meta"]), Spacer(1, 8)]
    for text in [
        "Played a key role in helping Fashol raise US$1.1 million from international investors, working closely with the founders on product design and development.",
        "Designed the in-house ERP for supply chain operations, covering product management, order tracking, delivery details, and support workflows.",
        "Coordinated with external ERP teams at Pandamart, Chaldal, Daily Shopping, and other major grocery retailers on supply chain requirements.",
        "Designed the UI/UX for an app used by people with limited digital experience, contributing to BDT 1.5 crore in sales within three months.",
        "Designed and helped deliver Jogaan and Banijjo, reaching 35,000+ phone-verified installs. The products supported wholesale price discovery and produce receiving and sales records.",
        "Contributed to Fashol Shelf's work supporting women, and to Jogaan's workflows that helped women send produce to market with less hassle.",
        "Helped take Hyperfarm from an early product idea to release on Google Play and the Apple App Store.",
        "Worked directly with farmers, traders, shop owners, and B2B customers, using field feedback to improve product workflows.",
    ]:
        story.append(bullet(text))
    story += [Spacer(1, 10), Paragraph("Freelance Mobile App Developer", S["job"]),
              Paragraph("Before July 2023", S["meta"]), Spacer(1, 5),
              bullet("Built mobile apps for freelance clients, turning their requirements into usable interfaces and working features.")]
    story += [PageBreak(), section("Selected Product Work")]
    projects = [
        (link(PORTFOLIO_URL + "#fashol-erp", "Fashol ERP") + " | Internal supply chain system", "Designed product catalogs, order lists, order details, delivery history, and support agent workflows. Coordinated with retail partners' ERP teams alongside the internal design work."),
        (link(PORTFOLIO_URL + "#jogaan", "Jogaan + Banijjo") + " | Farmer and wholesale market tools", "Designed and helped deliver tools for farmers, traders, and wholesale markets, including women sending produce through Jogaan. The connected workflow covered price discovery, receiving, weighing, sales, receipt printing, and updates by app and SMS. Price coverage spanned 13 markets and up to 40 SKUs daily. Jogaan is currently unavailable while management reviews its future."),
        (link(PORTFOLIO_URL + "#women-and-market-access", "Fashol Shelf") + " | Supporting women", "Contributed to Fashol Shelf, an initiative that supported women. This work strengthened my interest in women's empowerment through practical products and services."),
        ("Hyperfarm | Android and iOS", "Helped take the product from idea and interface design to release on both major app stores."),
        (link("https://aipointbd.com/", "AI Point BD") + " | Marketing tools for small businesses", "Worked on a Bengali-first workspace for creating post images and captions, editing images, scheduling content, and publishing to Facebook."),
        (link("https://mmpro.my/", "MMPro") + " | Personal finance app", "Worked on account, expense, budget, loan, and investment tracking, with offline access and sync between Android and web."),
    ]
    for title, description in projects:
        story.append(KeepTogether([Paragraph(title, S["job"]), Spacer(1, 4), Paragraph(description, S["body"]), Spacer(1, 10)]))
    story += [section("Next Initiative"), KeepTogether([
        Paragraph(link(PORTFOLIO_URL + "#digital-guardian", "Digital Guardian") + " | Concept and planning", S["job"]), Spacer(1, 4),
        Paragraph("Planning a personal safety app, starting with women travelling alone. "
                  "The proposed first version would alert trusted contacts, share location, and protect "
                  "uploaded incident records for 30 days. Next steps are user research, a small Android "
                  "prototype, and specialist review of privacy and misuse risks. Interested in "
                  "collaborating with developers and safety organisations.", S["body"]), Spacer(1, 8),
    ])]
    story += [section("Skills")]
    for label, detail in [
        ("Product & UX", "User research, user flows, wireframing, prototyping, usability testing, design systems, ERP interface design"),
        ("Development", "React, TypeScript, JavaScript, HTML, CSS, Flutter, Android, REST APIs, Git"),
        ("Tools", "Figma, Firebase, GitHub, VS Code, Adobe Creative Suite; AI tools for research and rapid prototyping"),
    ]:
        story.append(Paragraph(f"<b>{label}:</b> {detail}", S["body"]))
        story.append(Spacer(1, 5))
    story += [Spacer(1, 6), section("Education & Training"),
              Paragraph("<b>Diploma in Computer Science</b><br/>National Institute of Engineering and Technology", S["body"]), Spacer(1, 7),
              Paragraph("<b>Undergraduate studies - not completed</b><br/>Northern University Bangladesh", S["body"]),
              Paragraph("Left university to gain practical work experience. Plan to resume my studies.", S["body"]), Spacer(1, 7),
              Paragraph("<b>Mobile App Development</b> | Creative IT Institute", S["body"]), Spacer(1, 4),
              Paragraph("<b>UI/UX Design</b> | Creative IT Institute | 2020", S["body"])]
    return story


def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUTPUT), pagesize=A4,
        rightMargin=20 * mm, leftMargin=20 * mm,
        topMargin=16 * mm, bottomMargin=19 * mm,
        title="Md. Adilur Rashid - Curriculum Vitae",
        author="Md. Adilur Rashid",
        subject="User Experience Engineer and Product Builder",
    )
    doc.build(build_story(), onFirstPage=on_page, onLaterPages=on_page)
    from shutil import copyfile
    copyfile(OUTPUT, ROOT / "public" / OUTPUT.name)
    print(OUTPUT)


if __name__ == "__main__":
    main()
