onRecordAfterCreateSuccess((e) => {
 try {
 const escape = (value) => String(value || '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const message = new MailerMessage({ from: { name: 'Panoramic Stone & Paint' }, to: [{address:'info@panoramicstoneandpaint.com'}], subject:'New project enquiry — Panoramic Stone & Paint', html:'<h2>A new project enquiry is in your CRM</h2><p>Name: '+escape(e.record.getString('name'))+'</p><p>Email: '+escape(e.record.getString('email'))+'</p><p>Phone: '+escape(e.record.getString('phone'))+'</p><p>Service: '+escape(e.record.getString('service'))+'</p><p>Project: '+escape(e.record.getString('message'))+'</p>' });
 $app.newMailClient().send(message);
 } catch(err) {$app.logger().error('Client notification failed','error',String(err));}
 try { const response = $http.send({url:'http://localhost:3000/api/google-auto-sync',method:'POST',headers:{'Content-Type':'application/json','X-Internal-Secret':$os.getenv('INTERNAL_REQUEST_SECRET')},body:JSON.stringify({clientId:e.record.id}),timeout:90}); if(response.statusCode>=400) $app.logger().error('Drive sync failed; manual resync available','status',response.statusCode); } catch(err) {$app.logger().error('Drive sync failed; manual resync available','error',String(err));}
 e.next();
},'clients');
onRecordAfterUpdateSuccess((e) => {
 try { const response = $http.send({url:'http://localhost:3000/api/google-auto-sync',method:'POST',headers:{'Content-Type':'application/json','X-Internal-Secret':$os.getenv('INTERNAL_REQUEST_SECRET')},body:JSON.stringify({clientId:e.record.id}),timeout:90}); if(response.statusCode>=400) $app.logger().error('Drive sync failed; manual resync available','status',response.statusCode); } catch(err) {$app.logger().error('Drive sync failed; manual resync available','error',String(err));}
 e.next();
},'clients');
