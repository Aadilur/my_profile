#!/usr/bin/env python3
"""Generate the public, ATS-friendly PDF version of Md. Adilur Rashid's CV."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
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
            fontSize=8.5, leading=12.2, textColor=TEXT, alignment=TA_LEFT,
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
            fontSize=8.1, leading=11.2, textColor=TEXT,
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
    }


S = styles()


def link(url: str, label: str) -> str:
    return f'<link href="{url}" color="#2563EB">{label}</link>'


def section(title: str):
    return KeepTogether([
        Spacer(1, 3),
        Paragraph(title.upper(), S["section"]),
        Table([[""]], colWidths=[100 * mm], rowHeights=[0.5], style=TableStyle([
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
        [metric("35,000+", "phone-verified Jogaan and Banijjo installs"),
         metric("13 markets", "daily wholesale price coverage across Bangladesh")],
        [metric("Up to 40 SKUs/day", "perishable price updates managed by the team"),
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
        f'<b>Portfolio:</b> {link("https://adils-portfolio.web.app/", "adils-portfolio.web.app")}',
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


def on_page(canvas, doc):
    canvas.saveState()
    width, _ = A4
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.4)
    canvas.line(doc.leftMargin, 13 * mm, width - doc.rightMargin, 13 * mm)
    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(MUTED)
    canvas.drawString(doc.leftMargin, 8.5 * mm, "Md. Adilur Rashid | Curriculum Vitae")
    canvas.drawRightString(width - doc.rightMargin, 8.5 * mm, f"Page {doc.page}")
    canvas.restoreState()


def build_story():
    story = [header(), Spacer(1, 10)]

    story += [section("Professional Summary")]
    story.append(Paragraph(
        "Adaptable product professional with 3+ years of experience moving across UI design, "
        "user experience engineering, mobile app development, and AI-assisted delivery. I work "
        "directly with users, turn feedback into practical product decisions, and use prompt "
        "engineering to move quickly from an idea to a tested, working release.",
        S["body"],
    ))
    story.append(Spacer(1, 7))
    workflow = Paragraph(
        "<b>WORKING LOOP</b>&nbsp;&nbsp; IDEATE  -&gt;  DESIGN  -&gt;  DEVELOP  -&gt;  RELEASE  -&gt;  FEEDBACK  -&gt;  IDEATE",
        S["body_small"],
    )
    workflow_table = Table([[workflow]], colWidths=[168 * mm])
    workflow_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), PALE_BLUE),
        ("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#BFDBFE")),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story += [workflow_table, Spacer(1, 8), section("Selected Impact"), metric_table()]

    story += [Spacer(1, 8), section("Experience")]
    role_header = Table([
        [Paragraph("User Experience Engineer", S["job"]), Paragraph("July 2023 - Present", S["meta"])],
        [Paragraph("Fashol Dotcom Limited | Dhaka, Bangladesh", S["meta"]), ""],
    ], colWidths=[125 * mm, 43 * mm])
    role_header.setStyle(TableStyle([
        ("ALIGN", (1, 0), (1, 0), "RIGHT"),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("SPAN", (0, 1), (1, 1)),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
    ]))
    story.append(role_header)
    story += [
        bullet("Adapted across UI design, UX engineering, mobile delivery, product discovery, and AI-assisted prototyping as business priorities changed."),
        bullet("Worked directly with farmers, traders, and internal operators; used field feedback to refine workflows and release improvements quickly."),
        bullet("Designed and helped deliver Jogaan and Banijjo, reaching 35,000+ phone-verified installs and improving visibility into produce receiving, sales, and payments."),
        bullet("Supported daily wholesale prices for up to 40 perishable SKUs across 13 major markets, including Dhaka, Chattogram, Barishal, and Rajshahi."),
        bullet("Published Hyperfarm on both Google Play and the Apple App Store, covering product design through production release."),
        bullet("Contributed to products that supported BDT 1.5 crore in sales within three months and helped Fashol secure USD 1.1M in investment."),
    ]
    story.append(Spacer(1, 5))
    freelance_header = Table([
        [Paragraph("Freelance UI/UX Designer & Web Developer", S["job"]), Paragraph("Before July 2023", S["meta"])],
    ], colWidths=[125 * mm, 43 * mm])
    freelance_header.setStyle(TableStyle([
        ("ALIGN", (1, 0), (1, 0), "RIGHT"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    story += [freelance_header, bullet("Designed responsive websites and product interfaces, translating client needs into clear user flows and production-ready experiences.")]

    story.append(PageBreak())
    story += [section("Product Case Study: Jogaan + Banijjo")]
    story.append(Paragraph(
        "A connected agri-tech system built to make Bangladesh's produce trade more transparent. "
        "Jogaan helped farmers and traders find wholesale prices, price history, products, and logistics. "
        "Banijjo supported warehouse receiving and selling, connected with POS thermal printers, accepted "
        "digital-scale or manual weight input, and sent app notifications and SMS updates to farmers.",
        S["body"],
    ))
    story += [Spacer(1, 5)]
    story += [
        bullet("Reduced uncertainty around pricing and created a simple record of when produce was received and sold."),
        bullet("Designed for people with different levels of digital confidence, keeping the core workflows direct and practical."),
        bullet("The 2024 and 2025 watermelon seasons were the project's strongest moments, with direct farmer feedback confirming the value of better visibility and trust."),
        bullet("The service was free to use. Although Fashol's servers are now closed and the products are unavailable, the work remains a strong example of simple technology creating meaningful impact."),
    ]
    callout = Table([[Paragraph(
        "<b>Product principle:</b> Simple solution, big impact - digitize the real work people already do.",
        S["body_small"],
    )]], colWidths=[168 * mm])
    callout.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), PALE_BLUE),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story += [Spacer(1, 5), callout, Spacer(1, 8)]

    story += [section("Portfolio & Current Products")]
    products = [
        [Paragraph(f'{link("https://adils-portfolio.web.app/", "Portfolio")}', S["product"]),
         Paragraph("Selected product work, Jogaan and Banijjo case study, public screenshots, and downloadable CV.", S["body_small"])],
        [Paragraph(f'{link("https://aipointbd.com/", "AI Point BD")}', S["product"]),
         Paragraph("AI product experience focused on practical image generation and editing workflows, from interaction design to implementation.", S["body_small"])],
        [Paragraph(f'{link("https://mmpro.my/", "MMPro")}', S["product"]),
         Paragraph("Android financial services product with AI-assisted, loan, web-view, and day-to-day member workflows.", S["body_small"])],
        [Paragraph(f'{link("https://fashol.com/", "Fashol Website")}', S["product"]),
         Paragraph("Live company website supporting Fashol's digital presence and product communication.", S["body_small"])],
    ]
    product_table = Table(products, colWidths=[32 * mm, 136 * mm], hAlign="LEFT")
    product_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LINEBELOW", (0, 0), (-1, -2), 0.4, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    story += [product_table, Spacer(1, 8)]

    story += [section("Skills")]
    skill_data = [
        [Paragraph("Product & UX", S["product"]), Paragraph("Product discovery, user research, user flows, wireframing, prototyping, usability testing, design systems", S["body_small"])],
        [Paragraph("Engineering", S["product"]), Paragraph("React, TypeScript, JavaScript, HTML, CSS, Flutter, Android, REST APIs, Git", S["body_small"])],
        [Paragraph("AI-Assisted Delivery", S["product"]), Paragraph("Prompt engineering, rapid prototyping, AI-assisted research, content and workflow design", S["body_small"])],
        [Paragraph("Tools", S["product"]), Paragraph("Figma, VS Code, Firebase, GitHub, Adobe Creative Suite", S["body_small"])],
    ]
    skills_table = Table(skill_data, colWidths=[37 * mm, 131 * mm], hAlign="LEFT")
    skills_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
    ]))
    story += [skills_table, Spacer(1, 7)]

    story += [section("Education & Certification")]
    edu = Table([
        [Paragraph("B.Sc. in Computer Science & Engineering", S["product"]), Paragraph("Daffodil International University", S["body_small"])],
        [Paragraph("Mobile App Development", S["product"]), Paragraph("ICT Division, Government of Bangladesh | 2022", S["body_small"])],
    ], colWidths=[73 * mm, 95 * mm], hAlign="LEFT")
    edu.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
    ]))
    story += [edu, Spacer(1, 7)]

    story += [section("Professional References")]
    refs = [
        [Paragraph("Sakib Hossain", S["product"]), Paragraph(
            f'Founder & CEO, Fashol | {link("mailto:sakib@fashol.com", "sakib@fashol.com")} | {link("https://www.linkedin.com/in/sakibhossainn/", "LinkedIn")}', S["reference"])],
        [Paragraph("Abdullah Arafin", S["product"]), Paragraph(
            f'Assistant Manager, Product & Finance, Fashol | {link("https://www.linkedin.com/in/abdullah-arafin-06360b185/", "LinkedIn")}', S["reference"])],
        [Paragraph("Nafiz Al Sayem", S["product"]), Paragraph(
            f'Assistant Manager, People & Culture (HR), Fashol | {link("https://www.linkedin.com/in/nafizalsayem/", "LinkedIn")}', S["reference"])],
    ]
    refs_table = Table(refs, colWidths=[39 * mm, 129 * mm], hAlign="LEFT")
    refs_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LINEBELOW", (0, 0), (-1, -2), 0.35, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    story.append(refs_table)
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
    print(OUTPUT)


if __name__ == "__main__":
    main()
