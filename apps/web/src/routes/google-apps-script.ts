const source = `// Panoramic Stone & Paint — Google Drive client storage
// Set DRIVE_FOLDER_ID and SHARED_SECRET in Project Settings > Script properties.
// Deploy as a Web app: Execute as me, access Anyone.
// Keep the Drive folder private. Never paste the secret into the website UI.
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var payload = JSON.parse(e.postData.contents);
    var properties = PropertiesService.getScriptProperties();
    var secret = properties.getProperty('SHARED_SECRET');
    if (!secret || payload.secret !== secret) return reply({ok:false,error:'Unauthorized'});
    if (!Array.isArray(payload.clients) || payload.clients.length > 100) return reply({ok:false,error:'Invalid client batch'});
    var folderId = properties.getProperty('DRIVE_FOLDER_ID');
    if (!folderId) return reply({ok:false,error:'Drive folder is not configured'});
    lock.waitLock(30000);
    var folder = DriveApp.getFolderById(folderId);
    payload.clients.forEach(function(client) {
      if (!client.id || !/^[a-z0-9]{15}$/.test(client.id)) throw new Error('Invalid client ID');
      var name = 'panoramic-client-' + client.id + '.json';
      var records = folder.getFilesByName(name);
      var text = JSON.stringify(client, null, 2);
      if (records.hasNext()) records.next().setContent(text);
      else folder.createFile(name, text, MimeType.PLAIN_TEXT);
    });
    return reply({ok:true,count:payload.clients.length});
  } catch (error) {
    return reply({ok:false,error:'Could not save client records. Check the deployment settings.'});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
function reply(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
`;
export function loader() { return new Response(source,{headers:{'Content-Type':'text/plain; charset=utf-8','Content-Disposition':'attachment; filename="panoramic-google-apps-script.txt"'}}); }
