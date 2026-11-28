migrate((app) => {
 const users = app.findCollectionByNameOrId('users');
 users.createRule = null;
 users.fields.add(new SelectField({ name: 'role', values: ['admin', 'staff'], maxSelect: 1 }));
 users.updateRule = 'id = @request.auth.id && @request.body.role:changed = false';
 app.save(users);
 const admin = '@request.auth.id != "" && @request.auth.role = "admin"';
 const clients = new Collection({ name: 'clients', type: 'base', listRule: admin, viewRule: admin, createRule: '(@request.body.stage:isset = false && @request.body.notes:isset = false && @request.body.followup:isset = false) || (@request.auth.role = "admin")', updateRule: admin, deleteRule: admin, fields: [
 { name: 'name', type: 'text', required: true, max: 160 }, { name: 'email', type: 'email', required: true }, { name: 'phone', type: 'text', required: true, max: 50 },
 { name: 'service', type: 'select', values: ['Stone masonry', 'Painting', 'Stone & painting', 'Other'], maxSelect: 1, required: true },
 { name: 'property', type: 'select', values: ['Residential', 'Commercial'], maxSelect: 1 }, { name: 'location', type: 'text', max: 200 }, { name: 'message', type: 'text', max: 5000 },
 { name: 'stage', type: 'select', values: ['New', 'Contacted', 'Estimate sent', 'In progress', 'Completed', 'Closed'], maxSelect: 1 }, { name: 'notes', type: 'text', max: 10000 }, { name: 'followup', type: 'text', max: 10 },
 { name: 'created', type: 'autodate', onCreate: true }, { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true }
 ] }); app.save(clients);
}, (app) => { app.delete(app.findCollectionByNameOrId('clients')); const users = app.findCollectionByNameOrId('users'); users.fields.removeByName('role'); users.createRule = ''; users.updateRule = 'id = @request.auth.id'; app.save(users); });
