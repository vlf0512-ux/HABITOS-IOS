import fs from 'node:fs';
const file = 'ios/App/App/Info.plist';
if (!fs.existsSync(file)) {
  console.error('Projeto iOS ausente. Execute npx cap add ios primeiro.');
  process.exit(1);
}
let xml = fs.readFileSync(file, 'utf8');
if (!xml.includes('<key>CFBundleURLTypes</key>')) {
  const entry = `	<key>CFBundleURLTypes</key>
	<array>
		<dict>
			<key>CFBundleURLSchemes</key>
			<array>
				<string>habitos</string>
			</array>
		</dict>
	</array>
`;
  xml = xml.replace('</dict>\n</plist>', entry + '</dict>\n</plist>');
  fs.writeFileSync(file, xml);
}
console.log('Esquema de URL habitos:// registrado no iOS.');
