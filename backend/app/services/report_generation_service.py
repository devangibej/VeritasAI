from typing import Dict, Any
from datetime import datetime
from app.database.db import db_manager
from app.utils.pdf_generator import generate_pdf_report

class ReportGenerationService:
    def __init__(self):
        pass

    def create_report(self, report_dict: Dict[str, Any]) -> Dict[str, Any]:
        """
        Saves report into database and renders associated PDF dossier.
        """
        if not report_dict.get("created_at"):
            report_dict["created_at"] = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        # Generate PDF document
        try:
            pdf_path = generate_pdf_report(report_dict)
            report_dict["pdf_url"] = f"/reports/{report_dict['verification_id']}.pdf"
        except Exception as e:
            report_dict["pdf_url"] = None
            report_dict["pdf_error"] = str(e)

        # Persist to database
        db_manager.insert_one("verifications", report_dict)
        db_manager.insert_one("reports", {
            "report_id": report_dict["verification_id"],
            "verification_id": report_dict["verification_id"],
            "user_id": report_dict.get("user_id", "guest"),
            "pdf_url": report_dict.get("pdf_url"),
            "created_at": report_dict["created_at"]
        })

        return report_dict

report_service = ReportGenerationService()
