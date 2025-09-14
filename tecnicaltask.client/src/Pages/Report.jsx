import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { useLocation } from 'react-router-dom';
import robotoFontBase64 from '../assets/robotoFont';
import Sidebar from './Sidebar.jsx';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';


function Report({ data = [], ...props }) {

    const exportPDF = () => {
        const doc = jsPDF();

        doc.addFileToVFS("Roboto.ttf", robotoFontBase64);
        doc.addFont("Roboto.ttf", "Roboto", "normal");
        doc.setFont("Roboto");

        const now = new Date();
        const dateStr = now.toLocaleString();

        doc.text(`Звіт станом на: ${dateStr}`, 14, 15);

        const tableColumn = [
            "Name",
            "Supplier",
            "Date of manufacture",
            "Good by",
            "Quantity",
            "Fresh",
            "Storage"
        ];

        const tableRows = data.map(p => [
            p.name,
            p.supplierName || '—',
            p.dateMade,
            p.expiresAt,
            p.quantity,
            p.fresh < 50 ? `${p.fresh}%` : 'OK',
            p.storageName || '—'
        ]);

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 20,
            styles: {
                font: "Roboto"
            }
        });

        doc.save(`report_${now.toISOString()}.pdf`);
    };

    const exportExcel = () => {
        const wsData = [
            ["Звіт станом на:", new Date().toLocaleString()],
            [],
            [
                "Назва",
                "Постачальник",
                "Дата виготовлення",
                "Придатне до",
                "Кількість",
                "Свіжість (%)",
                "Склад"
            ],
            ...data.map(p => [
                p.name,
                p.supplierName || '—',
                p.dateMade,
                p.expiresAt,
                p.quantity,
                p.fresh < 50 ? `${p.fresh}%` : 'OK',
                p.storageName || '—'
            ])
        ];

        const ws = XLSX.utils.aoa_to_sheet(wsData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Звіт");

        const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

        const blob = new Blob([wbout], { type: "application/octet-stream" });
        saveAs(blob, `report_${new Date().toISOString()}.xlsx`);
    };

    return (
        <Modal
            {...props}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Генерація звіту
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p>
                    Ви можете експортувати дані у форматі PDF або Excel. У звіті буде відображено
                    актуальну інформацію про товари, включаючи постачальника, дати виготовлення та
                    придатності, кількість, фрешність і склад зберігання.
                </p>
                <div className="btn-center">
                    <Button variant="light" onClick={exportPDF}>Експорт у PDF</Button>
                </div>
                <div className="btn-center">
                    <Button variant="secondary" onClick={exportExcel}>Експорт у Excel</Button>
                </div>
            </Modal.Body>
            <Modal.Footer>
            </Modal.Footer>
        </Modal>
        
    );
}

export default Report;