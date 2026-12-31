// QIoTix catalogue. Prices are in US dollars.
const MODELS = {
  analog:  { name: 'Analog',   price: 192, io: '4-20 mA input' },
  digital: { name: 'Digital',  price: 215, io: 'Analog, plus RS-485 and SDI-12' },
  relay:   { name: 'Relay',    price: 223, io: 'Analog, plus 3 relays at 230 V' },
  full:    { name: 'Full I/O', price: 246, io: 'Analog, RS-485, SDI-12 and 3 relays' },
};
const FULL_COMMS = 77;
const EXTRAS = {
  sim:  { name: 'Second SIM slot with failover', price: 31 },
  lora: { name: 'LoRa radio', price: 46 },
  gps:  { name: 'GPS antenna', price: 15 },
  dc:   { name: '12 V DC input', price: 12 },
};
// box: counts towards the subscription. nodes: LoRa Nodes, charged separately on Plus and Max.
const PRODUCTS = [
  { id: 'gateway', kind: 'Gateways and loggers', name: 'BLU EDGE Gateway', price: 192, from: 1, box: 1, img: 'gateway-full-full',
    line: 'Mains-powered gateway with cellular and Wi-Fi. Choose the inputs and radios you need.',
    spec: [['Cellular', 'NB-IoT and LTE-M, with 2G fallback'], ['Wi-Fi', '2.4 GHz, 802.11 b/g/n'], ['Analog input', '1 x 4-20 mA, 16-bit'], ['RS-485', 'Modbus RTU (Digital and Full I/O)'], ['SDI-12', '1 port with 12 V sensor power (Digital and Full I/O)'], ['Relays', '3 changeover contacts, 230 V AC, 500 mA each (Relay and Full I/O)'], ['LoRa', '920 MHz or 433 MHz, by region (option)'], ['Storage', 'microSD card slot'], ['Mains supply', '85 to 264 V AC, 3 kV isolation'], ['Power use', 'About 1 to 1.5 W idle, 5.4 W at most'], ['Enclosure', 'Polycarbonate, 107 x 87 x 59 mm, 35 mm DIN rail'], ['Security', 'Secure chip holds the device certificate key']] },
  { id: 'logger-lp', kind: 'Gateways and loggers', name: 'BLU EDGE Logger LP', price: 230, box: 1, img: 'logger-lp',
    line: 'Low-power logger for sites with no mains. Runs from a 12 V battery and a solar panel.',
    spec: [['SIM', '2 slots with automatic failover'], ['Serial', 'RS-485 and RS-232'], ['Analog input', '4-20 mA'], ['Sensor supply', '12 V, switched on only when needed'], ['Clock', 'Real-time clock'], ['Power', '12 V battery and solar panel, sold separately']] },
  { id: 'logger', kind: 'Gateways and loggers', name: 'BLU EDGE Logger', price: 199, box: 1, img: 'logger',
    line: 'Solar NB-IoT data logger for a digital or analog sensor.',
    spec: [['Cellular', 'NB-IoT'], ['Serial', 'RS-485'], ['Analog input', '4-20 mA'], ['Power', 'Solar']] },
  { id: 'ethernet-node', kind: 'Nodes and expansion boards', name: 'BLU EDGE Ethernet Node', price: 130, box: 1, img: 'ethernet-node',
    line: 'Connects sensors through a wired network or Wi-Fi. Works on its own, without a gateway.',
    spec: [['Network', 'Ethernet and Wi-Fi'], ['Serial', 'RS-485 and SDI-12'], ['Inputs', 'Analog'], ['Clock', 'Real-time clock']] },
  { id: 'lora-node', kind: 'Nodes and expansion boards', name: 'BLU EDGE LoRa Node', price: 99, nodes: 1, img: 'lora-node',
    line: 'Wireless inputs and relays away from the gateway. Needs a gateway with LoRa.',
    spec: [['Radio', 'LoRa'], ['Relays', '4'], ['Inputs', '4 analog'], ['Works with', 'Any BLU EDGE Gateway fitted with LoRa']] },
  { id: 'adc', kind: 'Nodes and expansion boards', name: 'ADC-16 expansion board', price: 68, img: 'adc',
    line: 'Adds 16 analog channels to a gateway.',
    spec: [['Channels', '16 analog'], ['Fits', 'BLU EDGE Gateway, in the wider DIN enclosure or a second one beside it']] },
  { id: 'relay8', kind: 'Nodes and expansion boards', name: 'Relay-8 / Input-8 board', price: 76, img: 'relay8',
    line: 'Adds 8 relays, or 8 isolated inputs, to a gateway.', choice: ['Relay-8', 'Input-8'],
    spec: [['Versions', '8 relays, or 8 isolated inputs'], ['Fits', 'BLU EDGE Gateway, in the wider DIN enclosure or a second one beside it']] },
  { id: 'kit-battery', kind: 'Kits', name: 'Battery bank monitor kit', price: 245, was: 260, box: 1, img: 'kit-battery',
    line: 'Watch the voltage of every battery in a bank.', spec: [['In the kit', 'Analog gateway and ADC-16 board']] },
  { id: 'kit-pump', kind: 'Kits', name: 'Pump or valve control kit', price: 284, was: 299, box: 1, img: 'kit-pump',
    line: 'Switch pumps and valves from the platform.', spec: [['In the kit', 'Relay gateway and Relay-8 board'], ['Relay rating', 'Larger loads need a contactor']] },
  { id: 'kit-wireless', kind: 'Kits', name: 'Wireless I/O kit', price: 422, was: 436, box: 1, nodes: 2, img: 'kit-wireless',
    line: 'Inputs and relays across a site without new cable.', spec: [['In the kit', 'Analog gateway with LoRa, and two LoRa Nodes']] },
];
// Monthly price per box, billed annually, by number of boxes.
const TIERS = [[200, 3.85, 10], [50, 5, 11.55], [10, 6.15, 13.85], [1, 6.9, 15.4]];
const NODE_PRICE = { Free: 0, Plus: 1.15, Max: 1.9 };
const SECOND_SIM = 2.3;
const FREE_LIMIT = 5, MONTHLY_EXTRA = 0.2;
const PLAN_ROWS = [
  ['SIM data', 'Your own SIM', '1 SIM included', 'Both SIMs included'],
  ['Reporting interval', '1 hour', '5 minutes', '1 minute'],
  ['Data kept', '30 days', '1 year', '5 years'],
  ['Alerts', 'Email', 'Email and Telegram', 'Email, Telegram and SMS'],
  ['Users', '1', '5', 'Unlimited'],
  ['Relay control', 'Manual', 'Manual and schedules', 'Schedules and automation rules'],
  ['Data export', 'CSV', 'CSV and API', 'CSV, API and MQTT forwarding'],
  ['TLS 1.2 encryption', 'Yes', 'Yes', 'Yes'],
  ['Certificate per box', 'Yes', 'Yes', 'Yes'],
  ['Certificate renewal', 'Manual', 'Automatic', 'Automatic, on your schedule'],
  ['Your own certificate authority', 'No', 'No', 'Yes'],
  ['Sign-in', 'Password', 'Two-factor', 'Two-factor and single sign-on'],
  ['Audit log', 'No', '90 days', '5 years'],
  ['Remote firmware updates', 'Yes', 'Yes', 'Yes'],
  ['Your own branding', 'No', 'No', 'Yes'],
];
// Security page. Every statement comes from the BLU EDGE gateway, BluSense-D and BluLog platform specifications.
const SECURITY = {
  title: 'Cyber Secure, from the gateway to your sign-in',
  intro: 'Every gateway proves who it is, its link to the platform is encrypted, and each person can do only what their role allows.',
  gateway: [
    ['Keys in a secure chip', 'The private key that proves the gateway\'s identity is stored in a hardware secure chip, not in a file.'],
    ['One identity per gateway', 'Each gateway has its own X.509 certificate. If one is lost or stolen, that certificate can be revoked and the others keep working.'],
    ['Encrypted link, checked both ways', 'Data travels over MQTT with TLS 1.2. The gateway checks the platform, and the platform checks the gateway.'],
    ['Signed firmware', 'Firmware arrives over the air as a signed image, through an authenticated update job.'],
    ['Return to the last good version', 'The previous firmware is kept. If an update fails, the gateway goes back to it.'],
    ['Recovery from faults', 'A separate hardware watchdog guards against lock-ups. Readings are stored on the gateway if the network is down, then sent later.']],
  authn: [
    ['People', 'Each user has their own account. Free uses a password, Plus adds two-factor sign-in, and Max adds single sign-on.'],
    ['Gateways', 'The platform checks the certificate of each gateway before it accepts any data.'],
    ['Other systems', 'The API on Plus and Max works over HTTPS only. Each system gets its own credentials, and access can be limited to a list of IP addresses.']],
  roles: [
    ['Role', 'View data', 'Acknowledge alarms', 'Change alarm limits', 'Manage users'],
    ['Viewer', 'Yes', 'No', 'No', 'No'],
    ['Operator', 'Yes', 'Yes', 'No', 'No'],
    ['Engineer', 'Yes', 'Yes', 'Yes', 'No'],
    ['Administrator', 'Yes', 'Yes', 'Yes', 'Yes']],
  platform: [
    ['Encrypted storage', 'Data is encrypted where it is stored, as well as on its way from the gateway and to your browser.'],
    ['Private databases', 'Databases sit in a private network behind a firewall.'],
    ['Limited permissions inside', 'Each service in the platform can reach only the data and functions it needs.'],
    ['Your data kept separate', 'Your data is kept apart from the data of other customers.'],
    ['A record of changes', 'On Plus and Max, an audit log records sign-ins, alarm acknowledgements, setting changes and user changes.'],
    ['Hosted in Singapore', 'The platform runs on Amazon Web Services in the Singapore region.']],
  planRows: ['TLS 1.2 encryption', 'Certificate per box', 'Certificate renewal', 'Your own certificate authority', 'Users', 'Sign-in', 'Audit log'],
};
