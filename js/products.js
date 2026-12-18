/*
  RUINS — product catalogue.
  Everything the site shows comes from this one list.

  Prices: all 0 EGP for now. Change `price` when Ruins sets prices.
  Shopify: when the store is linked, paste each colour's variant IDs into
  `shopify` (one per size), e.g. shopify: { S: 4512..., M: 4512..., L: ..., XL: ... }.
  Checkout then sends the bag straight to Shopify's checkout.

  Images:
    cut = clean product cut-out (img/cut/NAME.webp) — used on the rail.
    on  = on-body photo (img/on/NAME.webp).
*/
window.RUINS = {
  shopDomain: 'ruinsco.myshopify.com',
  currency: 'EGP',
  sizes: ['S', 'M', 'L', 'XL'],   // default only; each product lists its own sizes below
  products: [
    {
      id: 'zip-hoodie', no: '01', name: 'Zip Hoodie', type: 'Jackets', price: 0,
      sizes: ['S', 'M', 'L'],
      blurb: 'Brushed fleece, cut boxy with dropped shoulders. Full-length metal zip and a deep front pocket.',
      details: ['Boxy fit, dropped shoulders', 'Full-length metal zip', 'Ribbed cuffs and hem', 'Fabric and care: coming soon'],
      colors: [
        { key: 'grey', label: 'Grey Marl', hex: '#b7b7b5', cut: 'hoodie-grey', on: 'hoodie-grey', shopify: { S: 68525062324451, M: 68525062357219, L: 68525062389987 }, shoot: ['zip-hoodie-grey-1', 'zip-hoodie-grey-2', 'zip-hoodie-grey-3', 'zip-hoodie-grey-4', 'zip-hoodie-grey-5', 'zip-hoodie-grey-6'] },
        { key: 'black', label: 'Black', hex: '#161616', cut: 'hoodie-black', on: 'hoodie-black', shopify: { S: 68525062455523, M: 68525062488291, L: 68525062521059 }, shoot: ['zip-hoodie-black-1', 'zip-hoodie-black-2', 'zip-hoodie-black-3', 'zip-hoodie-black-4'] },
        { key: 'brown', label: 'Brown', hex: '#5b4c3e', cut: 'hoodie-brown', on: 'hoodie-brown', shopify: { S: 68525062586595, M: 68525062619363, L: 68525062652131 }, shoot: ['zip-hoodie-brown-1', 'zip-hoodie-brown-2', 'zip-hoodie-brown-3'] }
      ]
    },
    {
      id: 'knit-zip-jacket', no: '02', name: 'Knit Zip Jacket', type: 'Jackets', price: 0, soon: true,   // shows "Coming soon" on its shop card
      preorder: 'Pre-order: this piece takes 2 weeks to be ready.',   // shown on the product page, in the bag and sent to Shopify checkout
      sizes: ['S/M', 'M/L'],
      blurb: 'A textured knit with a wide zip collar and a full-length metal zip. Fitted and cropped.',
      details: ['Wide zip collar', 'Full-length metal zip', 'Fitted, cropped body', 'Fabric and care: coming soon'],
      colors: [
        { key: 'black', label: 'Black', hex: '#161616', cut: 'zip-jacket-textured-black', on: null, shopify: { 'S/M': 68894933778659, 'M/L': 68894933811427 }, shoot: ['knit-zip-jacket-black-4', 'knit-zip-jacket-black-5', 'knit-zip-jacket-black-6', 'knit-zip-jacket-black-7', 'knit-zip-jacket-black-1', 'knit-zip-jacket-black-2', 'knit-zip-jacket-black-3'] },
        { key: 'brown', label: 'Chocolate', hex: '#3f2219', cut: 'zip-jacket-boucle-brown', on: null, shopify: { 'S/M': 68894933909731, 'M/L': 68894933942499 }, shoot: ['knit-zip-jacket-brown-1', 'knit-zip-jacket-brown-2', 'knit-zip-jacket-brown-3'] }
      ]
    },
    {
      id: 'knit-polo', no: '03', name: 'Knit Polo', type: 'Knitwear', price: 0,
      sizes: ['S/M', 'L/XL'],
      blurb: 'Long-sleeve knit polo with a three-button placket. Soft, structured, easy to dress up or down.',
      details: ['Three-button placket', 'Ribbed collar, cuffs and hem', 'Relaxed fit', 'Fabric and care: coming soon'],
      colors: [
        { key: 'black', label: 'Black', hex: '#161616', cut: 'polo-black', on: 'polo-black', shopify: { 'S/M': 68525063307491, 'L/XL': 68525063340259 }, shoot: ['knit-polo-black-1', 'knit-polo-black-2', 'knit-polo-black-3', 'knit-polo-black-4', 'knit-polo-black-5', 'knit-polo-black-6'] },
        { key: 'brown', label: 'Brown', hex: '#5a2f26', cut: 'polo-brown', on: 'polo-brown', shopify: { 'S/M': 68525063438563, 'L/XL': 68525063471331 }, shoot: ['knit-polo-brown-1', 'knit-polo-brown-2', 'knit-polo-brown-3', 'knit-polo-brown-4'] }
      ]
    },
    {
      id: 'knit-crewneck', no: '04', name: 'Knit Crewneck', type: 'Knitwear', price: 0,
      sizes: ['S/M', 'L/XL'],
      blurb: 'The everyday knit. Ribbed crew neck, dropped shoulders and a clean, boxy line.',
      details: ['Ribbed crew neck', 'Dropped shoulders', 'Boxy fit', 'Fabric and care: coming soon'],
      colors: [
        { key: 'chocolate', label: 'Chocolate', hex: '#4b241c', cut: 'crewneck-chocolate', on: 'crewneck-chocolate', shopify: { 'S/M': 68525063569635, 'L/XL': 68525063602403 }, shoot: ['knit-crewneck-chocolate-1', 'knit-crewneck-chocolate-2', 'knit-crewneck-chocolate-3', 'knit-crewneck-chocolate-4'] },
        { key: 'black', label: 'Black', hex: '#161616', cut: 'crewneck-black', on: 'crewneck-black', shopify: { 'S/M': 68525063700707, 'L/XL': 68525063733475 }, shoot: ['knit-crewneck-black-1', 'knit-crewneck-black-2', 'knit-crewneck-black-3', 'knit-crewneck-black-4', 'knit-crewneck-black-5', 'knit-crewneck-black-6'] }
      ]
    },
    {
      id: 'striped-off-shoulder', no: '05', name: 'Striped Off-Shoulder Knit', type: 'Knitwear', price: 0,
      sizes: ['S/M', 'M/L'],
      blurb: 'Bold stripes on a one-shoulder knit, gathered at the waist with a deep rib.',
      details: ['One-shoulder neckline', 'Deep ribbed waistband', 'Cropped fit', 'Fabric and care: coming soon'],
      colors: [
        { key: 'brown', label: 'Brown / Sky', hex: '#4b2a20', hex2: '#8fb3e3', cut: 'stripe-brown', on: 'stripe-brown', shopify: { 'S/M': 68525063995619, 'M/L': 68525064028387 }, shoot: ['striped-off-shoulder-brown-1', 'striped-off-shoulder-brown-2', 'striped-off-shoulder-brown-3', 'striped-off-shoulder-brown-4'] },
        { key: 'navy', label: 'Navy / Sky', hex: '#1d2535', hex2: '#a9c8ee', cut: 'stripe-navy', on: 'stripe-navy', shopify: { 'S/M': 68525064126691, 'M/L': 68525064159459 }, shoot: ['striped-off-shoulder-navy-1', 'striped-off-shoulder-navy-2', 'striped-off-shoulder-navy-3', 'striped-off-shoulder-navy-4'] }
      ]
    },
    {
      id: 'knit-henley', no: '06', name: 'Knit Henley', type: 'Knitwear', price: 0,
      sizes: ['S/M', 'L/XL'],
      blurb: 'A soft, relaxed knit with a short button placket. Quiet, warm, made to layer.',
      details: ['Button placket', 'Collarless neck', 'Relaxed fit', 'Fabric and care: coming soon'],
      colors: [
        { key: 'ivory', label: 'Ivory', hex: '#ece6d6', cut: 'henley-ivory', on: 'henley-cream', shopify: { 'S/M': 68894934040803, 'L/XL': 68894934073571 }, shoot: ['knit-henley-ivory-1', 'knit-henley-ivory-2', 'knit-henley-ivory-3', 'knit-henley-ivory-4'] },
        { key: 'black', label: 'Black', hex: '#161616', cut: 'henley-black', on: 'henley-black', shopify: { 'S/M': 68894934171875, 'L/XL': 68894934204643 }, shoot: ['knit-henley-black-1', 'knit-henley-black-2', 'knit-henley-black-3', 'knit-henley-black-4'] }
      ]
    },
    {
      id: 'ribbed-henley', no: '07', name: 'Ribbed Henley', type: 'Tops', price: 0,
      sizes: ['S', 'M', 'L'],
      blurb: 'A fitted long-sleeve rib with a four-button placket. Clean on its own, easy under a knit.',
      details: ['Four-button placket', 'Fine rib, fitted body', 'Long sleeves', 'Fabric and care: coming soon'],
      colors: [
        { key: 'white', label: 'White', hex: '#f7f7f5', cut: 'rib-henley-white', on: null, shopify: { S: 68894934302947, M: 68894934335715, L: 68894934368483 }, shoot: ['ribbed-henley-white-1', 'ribbed-henley-white-2', 'ribbed-henley-white-3', 'ribbed-henley-white-4', 'ribbed-henley-white-5', 'ribbed-henley-white-6'] },
        { key: 'brown', label: 'Chocolate', hex: '#4b241c', cut: 'rib-henley-brown', on: null, shopify: { S: 68894934434019, M: 68894934466787, L: 68894934499555 }, shoot: ['ribbed-henley-brown-1', 'ribbed-henley-brown-2', 'ribbed-henley-brown-3', 'ribbed-henley-brown-4'] },
        { key: 'black', label: 'Black', hex: '#161616', cut: 'rib-henley-black', on: null, shopify: { S: 68894934565091, M: 68894934597859, L: 68894934630627 }, shoot: ['ribbed-henley-black-1', 'ribbed-henley-black-2', 'ribbed-henley-black-3'] }
      ]
    },
    {
      id: 'striped-cardigan', no: '08', name: 'Striped Knit Cardigan', type: 'Knitwear', price: 0,
      sizes: ['S/M', 'M/L'],
      blurb: 'A boxy striped knit cardigan with a round neck and a buttoned front.',
      details: ['Round ribbed neck', 'Six-button front', 'Boxy fit', 'Fabric and care: coming soon'],
      colors: [
        { key: 'brown', label: 'Brown / Sky', hex: '#3d2418', hex2: '#a9c8ee', cut: 'stripe-cardigan-brown', on: null, shopify: { 'S/M': 69342145937635, 'M/L': 69342145970403 } },
        { key: 'burgundy', label: 'Burgundy / Pink', hex: '#4e0f1d', hex2: '#f4a7c8', cut: 'stripe-cardigan-burgundy-v2', on: null, shopify: { 'S/M': 69342148985059, 'M/L': 69342149017827 } }
      ]
    }
  ],

  /* The order pieces hang on the rail at the top of the page (product id / colour key). */
  rail: [
    ['zip-hoodie', 'grey'], ['knit-zip-jacket', 'black'], ['knit-henley', 'ivory'], ['knit-crewneck', 'chocolate'],
    ['striped-off-shoulder', 'brown'], ['striped-cardigan', 'brown'], ['zip-hoodie', 'black'], ['ribbed-henley', 'white'], ['knit-zip-jacket', 'brown'], ['knit-polo', 'brown'],
    ['knit-polo', 'black'], ['striped-off-shoulder', 'navy'], ['zip-hoodie', 'brown'], ['ribbed-henley', 'brown'], ['knit-crewneck', 'black'], ['striped-cardigan', 'burgundy'], ['knit-henley', 'black'], ['ribbed-henley', 'black']
  ],

  /* Shop grid order (Jana, Dec 2026): rows of two on phone.
     Polo + Henley / Sweater + Off-Shoulder + Striped Cardigan / the two jackets (one card per colour) / Top + Cardigan (the zip hoodie). */
  shop: [
    ['knit-polo'], ['knit-henley'],
    ['knit-crewneck'], ['striped-off-shoulder'], ['striped-cardigan'],
    ['knit-zip-jacket'],
    ['ribbed-henley'], ['zip-hoodie']
  ],

  /* The big scrolling showcase (giant word behind the piece). */
  showcase: [
    { id: 'knit-polo', color: 'brown', word: 'POLO' },
    { id: 'knit-zip-jacket', color: 'brown', word: 'JACKET' },
    { id: 'striped-cardigan', color: 'brown', word: 'STRIPE' }
  ]
};
