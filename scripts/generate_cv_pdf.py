#!/usr/bin/env python3
"""Generate the minimal single-page A4 ATS-friendly PDF CV for Md. Adilur Rashid."""

from pathlib import Path
from shutil import copyfile

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    Image,
    KeepTogether,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "MD_Adilur_Rashid_CV.pdf"
PUBLIC_OUTPUT = ROOT / "public" / OUTPUT.name
PROFILE_IMAGE = ROOT / "private-screenshots" / "original-public" / "adil_rounded_border.png"

PORTFOLIO_URL = "https://adils-portfolio.web.app/"
EMAIL = "adolrashid73@gmail.com"
PHONE = "+880 1874 427853"
LINKEDIN_URL = "https://www.linkedin.com/in/md-adilur-rashid-418a96171/"
GITHUB_URL = "https://github.com/Aadilur"

PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN_X = 18 * mm
MARGIN_TOP = 14 * mm
MARGIN_BOTTOM = 16 * mm
CONTENT_WIDTH = PAGE_WIDTH - (2 * MARGIN_X)

INK = colors.HexColor("#111827")
BODY = colors.HexColor("#374151")
MUTED = colors.HexColor("#6B7280")
RULE = colors.HexColor("#D1D5DB")
RULE_LIGHT = colors.HexColor("#E5E7EB")
LINK_BLUE = colors.HexColor("#2563EB")


def make_styles():
    base = getSampleStyleSheet()
    return {
        "name": ParagraphStyle(
            "Name",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=21,
            leading=23.5,
            textColor=INK,
            spaceAfter=2,
        ),
        "role": ParagraphStyle(
            "Role",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=9.8,
            leading=12.5,
            textColor=MUTED,
            spaceAfter=6,
        ),
        "contact": ParagraphStyle(
            "Contact",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=8.2,
            leading=12,
            textColor=BODY,
        ),
        "section": ParagraphStyle(
            "Section",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.0,
            leading=10,
            textColor=INK,
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=9.0,
            leading=13,
            textColor=BODY,
            alignment=TA_LEFT,
        ),
        "item_title": ParagraphStyle(
            "ItemTitle",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=9.2,
            leading=12,
            textColor=INK,
            spaceAfter=1.6,
        ),
        "item_desc": ParagraphStyle(
            "ItemDesc",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=8.85,
            leading=12.5,
            textColor=BODY,
        ),
        "meta": ParagraphStyle(
            "Meta",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=8.0,
            leading=11,
            textColor=MUTED,
            spaceAfter=2,
        ),
        "note": ParagraphStyle(
            "Note",
            parent=base["Normal"],
            fontName="Helvetica-Oblique",
            fontSize=7.8,
            leading=10.5,
            textColor=MUTED,
            spaceAfter=4,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=8.85,
            leading=12.5,
            textColor=BODY,
            leftIndent=10,
            firstLineIndent=-7,
            spaceAfter=3,
        ),
        "skill_label": ParagraphStyle(
            "SkillLabel",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.85,
            leading=12.5,
            textColor=INK,
        ),
        "skill_value": ParagraphStyle(
            "SkillValue",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=8.85,
            leading=12.5,
            textColor=BODY,
        ),
        "edu_item": ParagraphStyle(
            "EduItem",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=8.85,
            leading=12.6,
            textColor=BODY,
            spaceAfter=3.8,
        ),
        "ref_name": ParagraphStyle(
            "RefName",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=8.6,
            leading=11.2,
            textColor=INK,
            spaceAfter=1,
        ),
        "ref_role": ParagraphStyle(
            "RefRole",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=7.6,
            leading=10.5,
            textColor=MUTED,
            spaceAfter=1.8,
        ),
        "ref_links": ParagraphStyle(
            "RefLinks",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=7.8,
            leading=10.5,
            textColor=BODY,
        ),
    }


S = make_styles()


def link(url: str, label: str, color: str = "#2563EB") -> str:
    return f'<link href="{url}" color="{color}">{label}</link>'


def sep() -> str:
    return '<font name="Helvetica" color="#9CA3AF"> | </font>'


def section_heading(title: str, top_space: float = 14):
    rule_table = Table(
        [[Paragraph(title.upper(), S["section"])]],
        colWidths=[CONTENT_WIDTH],
        hAlign="LEFT",
        style=TableStyle([
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
            ("LINEBELOW", (0, 0), (-1, -1), 0.6, RULE),
        ]),
    )
    return KeepTogether([
        Spacer(1, top_space),
        rule_table,
        Spacer(1, 6.5),
    ])


def bullet(text: str):
    return Paragraph(f"&bull;  {text}", S["bullet"])


def header():
    line1 = (
        f'{link(f"mailto:{EMAIL}", EMAIL)}'
        f"{sep()}{PHONE}"
        f"{sep()}Dhamrai, Dhaka, Bangladesh"
    )
    line2 = (
        f'{link(PORTFOLIO_URL, "adils-portfolio.web.app")}'
        f'{sep()}{link(LINKEDIN_URL, "linkedin.com/in/md-adilur-rashid")}'
        f'{sep()}{link(GITHUB_URL, "github.com/Aadilur")}'
    )
    left = [
        Paragraph("Md. Adilur Rashid", S["name"]),
        Paragraph("UX Engineer &amp; Product Builder", S["role"]),
        Paragraph(f"{line1}<br/>{line2}", S["contact"]),
    ]

    photo_size = 21.5 * mm
    photo_col = 24 * mm
    text_col = CONTENT_WIDTH - photo_col
    photo = Image(str(PROFILE_IMAGE), width=photo_size, height=photo_size)

    table = Table(
        [[left, photo]],
        colWidths=[text_col, photo_col],
        hAlign="LEFT",
        style=TableStyle([
            ("VALIGN", (0, 0), (0, 0), "TOP"),
            ("VALIGN", (1, 0), (1, 0), "MIDDLE"),
            ("ALIGN", (1, 0), (1, 0), "RIGHT"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ("LINEBELOW", (0, 0), (-1, -1), 0.75, RULE),
        ]),
    )
    return table


def project_item(name: str, url: str, display_domain: str, description: str, bottom_space: float = 5.6):
    domain_link = f'<font name="Helvetica">{link(url, display_domain)}</font>'
    title_html = f'{name}{sep()}{domain_link}'
    return KeepTogether([
        Paragraph(title_html, S["item_title"]),
        Paragraph(description, S["item_desc"]),
        Spacer(1, bottom_space),
    ])


def skills_table():
    rows = [
        [
            Paragraph("Design:", S["skill_label"]),
            Paragraph("UI/UX, User Research, Prototyping, Design Systems, ERP Workflows", S["skill_value"]),
        ],
        [
            Paragraph("Engineering:", S["skill_label"]),
            Paragraph("React, TypeScript, Flutter, Android, Node.js, REST APIs", S["skill_value"]),
        ],
        [
            Paragraph("Tools:", S["skill_label"]),
            Paragraph("Figma, Firebase, Git, GitHub", S["skill_value"]),
        ],
        [
            Paragraph("AI &amp; Automation:", S["skill_label"]),
            Paragraph("AI Automation, Agent Skills, Remotion, AI API Integration, Prompt Engineering", S["skill_value"]),
        ],
    ]
    return Table(
        rows,
        colWidths=[30 * mm, CONTENT_WIDTH - 30 * mm],
        hAlign="LEFT",
        style=TableStyle([
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 4.5),
            ("BOTTOMPADDING", (0, -1), (-1, -1), 0),
        ]),
    )


def references_row():
    col_w = CONTENT_WIDTH / 3.0
    gap = 5 * mm

    def ref_cell(name: str, role: str, links_html: str):
        return [
            Paragraph(name, S["ref_name"]),
            Paragraph(role, S["ref_role"]),
            Paragraph(links_html, S["ref_links"]),
        ]

    data = [[
        ref_cell(
            "Sakib Hossain",
            "Founder &amp; CEO,<br/>Fashol",
            f'{link("mailto:sakib@fashol.com", "sakib@fashol.com")}'
            f'{sep()}{link("https://www.linkedin.com/in/sakibhossainn/", "LinkedIn")}',
        ),
        ref_cell(
            "Abdullah Arafin",
            "Assistant Manager, Product &amp; Finance,<br/>Fashol",
            link("https://www.linkedin.com/in/abdullah-arafin-06360b185/", "LinkedIn"),
        ),
        ref_cell(
            "Nafiz Al Sayem",
            "Assistant Manager, People &amp; Culture (HR),<br/>Fashol",
            link("https://www.linkedin.com/in/nafizalsayem/", "LinkedIn"),
        ),
    ]]

    return Table(
        data,
        colWidths=[col_w, col_w, col_w],
        hAlign="LEFT",
        style=TableStyle([
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (0, 0), 0),
            ("RIGHTPADDING", (0, 0), (0, 0), gap),
            ("LEFTPADDING", (1, 0), (1, 0), gap * 0.5),
            ("RIGHTPADDING", (1, 0), (1, 0), gap * 0.5),
            ("LEFTPADDING", (2, 0), (2, 0), gap),
            ("RIGHTPADDING", (2, 0), (2, 0), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]),
    )


def on_page(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(RULE_LIGHT)
    canvas.setLineWidth(0.5)
    canvas.line(doc.leftMargin, 12.5 * mm, PAGE_WIDTH - doc.rightMargin, 12.5 * mm)

    font_name = "Helvetica"
    font_size = 7.3
    canvas.setFont(font_name, font_size)
    canvas.setFillColor(MUTED)

    left_prefix = "Md. Adilur Rashid | "
    left_link_label = "adils-portfolio.web.app"
    left_y = 8.2 * mm
    canvas.drawString(doc.leftMargin, left_y, left_prefix)
    prefix_w = stringWidth(left_prefix, font_name, font_size)
    link_x = doc.leftMargin + prefix_w
    link_w = stringWidth(left_link_label, font_name, font_size)
    canvas.drawString(link_x, left_y, left_link_label)
    canvas.linkURL(
        PORTFOLIO_URL,
        (link_x - 1, left_y - 2, link_x + link_w + 1, left_y + font_size + 1),
        relative=0,
        thickness=0,
    )

    canvas.drawRightString(PAGE_WIDTH - doc.rightMargin, left_y, "Updated 2026")
    canvas.restoreState()


def build_story():
    story = [header()]

    story.append(section_heading("Summary", top_space=11.5))
    story.append(Paragraph(
        "UX engineer and product builder with 3+ years of product, ERP, and mobile app experience. "
        "Currently maintaining three live hobby projects while previous Fashol products are no longer live.",
        S["body"],
    ))

    story.append(section_heading("Live Projects (Hobby)", top_space=12))
    story.append(project_item(
        "MMPro",
        "https://mmpro.my",
        "mmpro.my",
        "Personal finance app (Android and web) for tracking expenses, budgets, loans, and investments "
        "with offline support and real-time sync.",
    ))
    story.append(project_item(
        "Deshi Ghotok",
        "https://deshighotok.com",
        "deshighotok.com",
        "Bilingual matrimony platform (Bangla and English, web and Android) for Bangladeshis at home "
        "and abroad, with privacy controls and verification.",
    ))
    story.append(project_item(
        "Mini Workers",
        "https://miniworkers.org",
        "miniworkers.org",
        "Map-based local platform in Bangladesh connecting people with nearby skilled workers and job opportunities.",
        bottom_space=0,
    ))

    story.append(section_heading("Experience", top_space=12))
    story.append(Paragraph(
        f'User Experience Engineer{sep()}<font name="Helvetica" color="#374151">Fashol Dotcom Limited</font>',
        S["item_title"],
    ))
    story.append(Paragraph(
        "July 2023 - Present | Dhaka, Bangladesh | Joined as UI/UX Designer",
        S["meta"],
    ))
    story.append(Paragraph(
        "Previous Fashol products listed below are no longer live.",
        S["note"],
    ))
    for text in [
        "Contributed to product design and development supporting a US$1.1M international funding raise.",
        "Designed the in-house ERP (catalogs, orders, deliveries, support) and coordinated with ERP teams at Pandamart, Chaldal, and Daily Shopping.",
        "Designed and helped deliver Jogaan + Banijjo (35,000+ phone-verified installs), Hyperfarm (Android and iOS), and contributed to Fashol Shelf.",
    ]:
        story.append(bullet(text))

    story.append(Spacer(1, 6.5))
    story.append(Paragraph(
        f'Freelance Mobile App Developer{sep()}<font name="Helvetica" color="#374151">Independent</font>',
        S["item_title"],
    ))
    story.append(Paragraph("Before July 2023", S["meta"]))
    story.append(Spacer(1, 1))
    story.append(bullet(
        "Built mobile apps for clients, turning requirements into usable interfaces and working features."
    ))

    story.append(section_heading("Skills", top_space=11.5))
    story.append(skills_table())

    story.append(section_heading("Education &amp; Training", top_space=12))
    edu_entries = [
        "<b>Diploma in Computer Science</b> - National Institute of Engineering and Technology",
        "<b>Undergraduate studies (not completed)</b> - Northern University Bangladesh<br/>"
        '<font size="8.1" color="#6B7280">(left for practical work experience; plan to resume)</font>',
        "<b>Mobile App Development &amp; UI/UX Design (2020)</b> - Creative IT Institute",
    ]
    for i, entry in enumerate(edu_entries):
        p = Paragraph(entry, S["edu_item"] if i < len(edu_entries) - 1 else S["item_desc"])
        story.append(p)

    story.append(section_heading("References", top_space=12))
    story.append(references_row())

    return story


def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = BaseDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        rightMargin=MARGIN_X,
        leftMargin=MARGIN_X,
        topMargin=MARGIN_TOP,
        bottomMargin=MARGIN_BOTTOM,
        title="Md. Adilur Rashid - CV",
        author="Md. Adilur Rashid",
        subject="UX Engineer and Product Builder",
    )
    frame = Frame(
        MARGIN_X,
        MARGIN_BOTTOM,
        CONTENT_WIDTH,
        PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
        id="main",
    )
    doc.addPageTemplates([PageTemplate(id="cv", frames=[frame], onPageEnd=on_page)])
    doc.build(build_story())
    copyfile(OUTPUT, PUBLIC_OUTPUT)
    print(f"Generated: {OUTPUT}")
    print(f"Copied to: {PUBLIC_OUTPUT}")


if __name__ == "__main__":
    main()
