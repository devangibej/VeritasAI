from pathlib import Path
from typing import Dict, Any
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from app.config import REPORTS_DIR

def generate_pdf_report(report_data: Dict[str, Any]) -> str:
    """
    Builds a professional, cyber-forensics styled PDF report using ReportLab.
    Saves to /reports/{verification_id}.pdf and returns the file path.
    """
    verification_id = report_data.get("verification_id", "VER-UNKNOWN")
    pdf_filename = f"{verification_id}.pdf"
    pdf_path = REPORTS_DIR / pdf_filename

    doc = SimpleDocTemplate(
        str(pdf_path),
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    primary_color = colors.HexColor("#0D1527")
    accent_color = colors.HexColor("#00B4D8")
    text_dark = colors.HexColor("#1E293B")
    text_muted = colors.HexColor("#64748B")

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=accent_color,
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        textColor=text_muted,
        spaceAfter=12
    )

    section_style = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=primary_color,
        spaceBefore=12,
        spaceAfter=6
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=text_dark
    )

    story = []

    # Header banner
    story.append(Paragraph("VERITAS AI — DIGITAL MEDIA FORENSICS & VERIFICATION DOSSIER", title_style))
    story.append(Paragraph(f"Official Automated Verification Dossier | ID: <b>{verification_id}</b> | Timestamp: {report_data.get('created_at', 'N/A')}", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=accent_color, spaceAfter=12))

    # Core metadata summary table
    status_val = report_data.get("status", "Under Review")
    status_color = colors.HexColor("#10B981") if status_val == "Supported" else (
        colors.HexColor("#EF4444") if status_val == "Contradicted" else colors.HexColor("#F59E0B")
    )

    summary_data = [
        [
            Paragraph("<b>Subject / Title:</b>", body_style),
            Paragraph(str(report_data.get("title", "Digital Content Analysis")), body_style),
            Paragraph("<b>Submission Type:</b>", body_style),
            Paragraph(str(report_data.get("submission_type", "Text")).upper(), body_style),
        ],
        [
            Paragraph("<b>Verification Status:</b>", body_style),
            Paragraph(f"<b><font color='{status_color.hexval()}'>{status_val}</font></b>", body_style),
            Paragraph("<b>AI Confidence:</b>", body_style),
            Paragraph(f"<b>{report_data.get('confidence_score', 0)}%</b>", body_style),
        ]
    ]

    t_summary = Table(summary_data, colWidths=[100, 190, 110, 140])
    t_summary.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#F8FAFC")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#E2E8F0")),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_summary)
    story.append(Spacer(1, 10))

    # Executive AI Decision Explanation
    story.append(Paragraph("EXECUTIVE FINDINGS & EXPLAINABILITY", section_style))
    story.append(Paragraph(report_data.get("decision_explanation", "No explanation recorded."), body_style))
    story.append(Spacer(1, 10))

    # Extracted Claims
    claims = report_data.get("extracted_claims", [])
    if claims:
        story.append(Paragraph("PRIMARY EXTRACTED FACTUAL CLAIMS", section_style))
        claim_rows = [["#", "Proposition / Claim Statement", "Classification", "Confidence"]]
        for idx, c in enumerate(claims[:5]):
            claim_rows.append([
                str(idx + 1),
                Paragraph(c.get("text", ""), body_style),
                c.get("status", "N/A"),
                f"{c.get('confidence', 0)}%"
            ])
        t_claims = Table(claim_rows, colWidths=[25, 345, 95, 75])
        t_claims.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), primary_color),
            ('TEXTCOLOR', (0,0), (-1,0), colors.white),
            ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
            ('FONTSIZE', (0,0), (-1,0), 8),
            ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
            ('TOPPADDING', (0,0), (-1,-1), 4),
            ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ]))
        story.append(t_claims)
        story.append(Spacer(1, 10))

    # Manipulation Indicators (for image/video)
    indicators = report_data.get("manipulation_indicators", [])
    if indicators:
        story.append(Paragraph("DETECTED FORENSIC MANIPULATION INDICATORS", section_style))
        ind_rows = [["Indicator Type", "Severity", "Confidence", "Forensic Detail"]]
        for ind in indicators:
            ind_rows.append([
                ind.get("type", ""),
                ind.get("severity", ""),
                f"{ind.get('confidence', 0)}%",
                Paragraph(ind.get("description", ""), body_style)
            ])
        t_ind = Table(ind_rows, colWidths=[140, 60, 60, 280])
        t_ind.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#334155")),
            ('TEXTCOLOR', (0,0), (-1,0), colors.white),
            ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
            ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
            ('TOPPADDING', (0,0), (-1,-1), 4),
            ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ]))
        story.append(t_ind)
        story.append(Spacer(1, 10))

    # Evidence Breakdown
    supp_ev = report_data.get("supporting_evidence", [])
    contr_ev = report_data.get("contradicting_evidence", [])

    if supp_ev or contr_ev:
        story.append(Paragraph("CORROBORATING & CONTRADICTING EVIDENCE", section_style))
        ev_rows = [["Stance", "Source", "Credibility", "Excerpt"]]
        for ev in contr_ev[:3]:
            ev_rows.append([
                "Contradicting",
                Paragraph(f"<b>{ev.get('source_name')}</b>", body_style),
                f"{ev.get('credibility_score', 0)}%",
                Paragraph(ev.get("snippet", "")[:180] + "...", body_style)
            ])
        for ev in supp_ev[:3]:
            ev_rows.append([
                "Supporting",
                Paragraph(f"<b>{ev.get('source_name')}</b>", body_style),
                f"{ev.get('credibility_score', 0)}%",
                Paragraph(ev.get("snippet", "")[:180] + "...", body_style)
            ])
        t_ev = Table(ev_rows, colWidths=[80, 110, 60, 290])
        t_ev.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1E293B")),
            ('TEXTCOLOR', (0,0), (-1,0), colors.white),
            ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
            ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#CBD5E1")),
            ('TOPPADDING', (0,0), (-1,-1), 4),
            ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ]))
        story.append(t_ev)
        story.append(Spacer(1, 10))

    # Limitations & Legal Disclaimer
    story.append(Paragraph("LIMITATIONS & SYSTEM DISCLAIMER", section_style))
    limitations_text = "<br/>".join([f"• {lim}" for lim in report_data.get("limitations", [])])
    story.append(Paragraph(limitations_text, body_style))
    story.append(Spacer(1, 8))
    story.append(Paragraph("<i>VeritasAI is an automated decision-support system. Findings are intended for educational and investigative research, not legal evidence.</i>", subtitle_style))

    # Build PDF
    doc.build(story)
    return str(pdf_path)
