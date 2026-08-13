export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * Google Apps Script (GS) Code - เวอร์ชันปรับปรุงรองรับการบันทึกข้อมูล 100%
 * สำหรับระบบบทเรียนออนไลน์ วิชา AI เรื่อง AI ในชีวิตประจำวัน (ปวช.1)
 * 
 * Google Sheet ID: 1AvVKg5YdaNXCVVW7lROul6tYXcq0cbJ2J12qBvzLcOw
 * Web App URL: https://script.google.com/macros/s/AKfycbwUqhWLlZmlvjR-VMN4FxO2lH29YRY0Xi32uIMWRRmPaZQoahvsZpD8Vt7rwP8-tRUeEA/exec
 */

const SHEET_ID = '1AvVKg5YdaNXCVVW7lROul6tYXcq0cbJ2J12qBvzLcOw';
const SHEET_NAME = 'StudentLogs';

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success', message: 'Online Learning AI System is active' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    // 1. ค้นหาไฟล์ Google Sheet (ใช้ทั้ง Active และ ID เพื่อป้องกัน Error Permission)
    let doc;
    try {
      doc = SpreadsheetApp.getActiveSpreadsheet();
    } catch(err) {
      doc = null;
    }
    
    if (!doc && SHEET_ID) {
      try {
        doc = SpreadsheetApp.openById(SHEET_ID);
      } catch(err) {
        doc = null;
      }
    }

    if (!doc) {
      throw new Error("ไม่สามารถเปิด Google Sheet ได้ กรุณาตรวจสอบสิทธิ์การเข้าถึงไฟล์");
    }

    // 2. ค้นหาแผ่นงาน (Sheet) หากไม่มีจะสร้างให้อัตโนมัติ
    let sheet = doc.getSheetByName(SHEET_NAME);
    if (!sheet) {
      const sheets = doc.getSheets();
      if (sheets.length > 0 && sheets[0].getName() === 'Sheet1') {
        sheet = sheets[0];
        sheet.setName(SHEET_NAME);
      } else {
        sheet = doc.insertSheet(SHEET_NAME);
      }
    }

    // 3. หากเป็นแผ่นงานว่าง ให้เพิ่มหัวข้อคอลัมน์ (Headers)
    if (sheet.getLastRow() === 0) {
      const headers = [
        'วันเวลาบันทึก',
        'ชื่อ-นามสกุล',
        'ระดับชั้น',
        'วิชา',
        'คะแนนก่อนเรียน (5)',
        'คะแนนหลังเรียน (10)',
        'พัฒนาการ (%)',
        'ระดับคุณภาพ',
        'เวลาเข้าสู่ระบบ',
        'เวลาออกจากระบบ',
        'เหตุการณ์บันทึก'
      ];
      sheet.appendRow(headers);
      
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground('#f97316');
      headerRange.setFontColor('#ffffff');
      headerRange.setFontWeight('bold');
      headerRange.setHorizontalAlignment('center');
      sheet.setFrozenRows(1);
    }

    // 4. แปลงข้อมูลที่ส่งมาจากหน้าเว็บ (รองรับทั้ง JSON และ Form Data)
    let rawData = {};
    if (e && e.postData && e.postData.contents) {
      try {
        rawData = JSON.parse(e.postData.contents);
      } catch(jsonErr) {
        rawData = e.parameter || {};
      }
    } else if (e && e.parameter) {
      rawData = e.parameter;
    }

    const timestamp = new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' });
    const studentName = rawData.studentName || rawData.name || 'ไม่ระบุชื่อ';
    const level = rawData.level || 'ปวช.1';
    const subject = rawData.subject || 'AI';
    const preScore = (rawData.preTestScore !== undefined && rawData.preTestScore !== null && rawData.preTestScore !== '') ? rawData.preTestScore : '-';
    const postScore = (rawData.postTestScore !== undefined && rawData.postTestScore !== null && rawData.postTestScore !== '') ? rawData.postTestScore : '-';
    const developmentPercent = (rawData.developmentPercent !== undefined && rawData.developmentPercent !== null && rawData.developmentPercent !== '') ? rawData.developmentPercent + '%' : '-';
    const qualityLevel = rawData.qualityLevel || '-';
    const loginTime = rawData.loginTime || '-';
    const logoutTime = rawData.logoutTime || '-';
    const action = rawData.action || 'บันทึกข้อมูลทั่วไป';

    // 5. บันทึกแถวใหม่ลงใน Sheet
    sheet.appendRow([
      timestamp,
      studentName,
      level,
      subject,
      preScore,
      postScore,
      developmentPercent,
      qualityLevel,
      loginTime,
      logoutTime,
      action
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        result: 'success',
        message: 'บันทึกข้อมูลลง Google Sheet เรียบร้อยแล้ว!',
        timestamp: timestamp
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        result: 'error',
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}
`;
