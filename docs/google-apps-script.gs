const notifyEmail = 'info@efritindigital.co.uk';
const sheetName = 'Leads';

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    const headers = [
      'Timestamp',
      'Name',
      'Email',
      'Phone',
      'Company / Website',
      'Service',
      'Project Type',
      'Add-ons',
      'Festive Discount',
      'Estimated Total',
      'Notes'
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    const addonsText = Array.isArray(data.addons)
      ? data.addons.join(', ')
      : (data.addons || '');

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.company || '',
      data.service || 'General Contact',
      data.projectType || '',
      addonsText,
      data.festiveDiscount || '',
      data.estimatedTotal || '',
      data.notes || ''
    ]);

    const subject = data.projectType
      ? `New Quote Request: ${data.projectType} (${data.estimatedTotal || ''}) — ${data.name || 'Lead'}`
      : `New Project Enquiry from ${data.name || 'Website Visitor'}`;

    const body = [
      `Name: ${data.name || '-'}`,
      `Email: ${data.email || '-'}`,
      `Phone / WhatsApp: ${data.phone || '-'}`,
      `Company / Website: ${data.company || '-'}`,
      '',
      `Service: ${data.service || 'General Contact'}`,
      `Project Type: ${data.projectType || '-'}`,
      `Add-ons: ${addonsText || '-'}`,
      `Festive Discount: ${data.festiveDiscount || '-'}`,
      `Estimated Total: ${data.estimatedTotal || '-'}`,
      '',
      'Notes / Message:',
      data.notes || '-'
    ].join('\n');

    MailApp.sendEmail({
      to: notifyEmail,
      replyTo: data.email || notifyEmail,
      subject: subject,
      body: body
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: 'Efritin Digital lead endpoint active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
