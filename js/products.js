/*
 * Product and media manifest for Agni Lighters.
 * Edit product names, descriptions, image paths, and media matches here.
 * A "pending" record is intentionally not shown in the public catalogue until
 * it has a unique, verified product-to-media match.
 */
const VIDEO_FILES = [
  ["agni-reserve.mp4", "WhatsApp Video 2026-12-17 at 1.36.59 PM (2).mp4", 7.43, "848x480", 1404316, "C9FA6D186E47504D74BCA9FDAF3E9CD38E8E32FDDC9388A73F333A5494C9E890"],
  ["amber-arc.mp4", "WhatsApp Video 2026-12-17 at 1.36.52 PM (1).mp4", 12.25, "848x478", 2595458, "43D41C0BB9A49751FC896082498A061B22AD1A0B3E499E8B5F908657F31A6180"],
  ["aster-collector.mp4", "WhatsApp Video 2026-12-17 at 1.36.52 PM.mp4", 13.89, "478x850", 2959560, "FF66EF9EDBC116EB3F568BA7089D27FC497056B0D732D97574C7168CC478981C"],
  ["astral-path.mp4", "WhatsApp Video 2026-12-17 at 1.36.57 PM.mp4", 7.06, "848x480", 1325762, "C9E4CA64BA74027CB084A9733E378C2E100D887C8C4AA24E746F743D7D848336"],
  ["atlas-black.mp4", "WhatsApp Video 2026-12-17 at 1.36.53 PM.mp4", 20.02, "478x850", 4266840, "FD4A4C1CE428140E77AC7E53DE6C8DCF4E03BD72761768DFB70294ECEE42E246"],
  ["celestial-09.mp4", "WhatsApp Video 2026-12-17 at 1.36.50 PM (2).mp4", 13.19, "478x850", 2830669, "F876A200502A218216EA94BEE516F3F95591B1AA5F07F9433E66D8E6A5864556"],
  ["classic-no-4.mp4", "WhatsApp Video 2026-12-17 at 1.36.48 PM (1).mp4", 11.62, "478x850", 2491704, "EB3E5F79A763A668F670B604E7E672DDD9DC1D601935103C05DA7C728F5FC9D1"],
  ["cobra-coil.mp4", "WhatsApp Video 2026-12-17 at 1.36.57 PM (2).mp4", 4.99, "848x480", 944807, "F6BFCC0070DF410BF3F348E30E16D5FF9DDF8D08B5E53CB79C9ED27A6A770350"],
  ["deccan-etch.mp4", "WhatsApp Video 2026-12-17 at 1.36.48 PM (2).mp4", 7, "478x850", 1489863, "3DE9CFF8D904E9721E6CFC5052D878C08AE133DD6EBF7FB73C3E78E44E11ACC9"],
  ["deccan-maze.mp4", "WhatsApp Video 2026-12-17 at 1.36.54 PM (1).mp4", 10.81, "848x478", 2294514, "7E1D963427382EC208E560665D0B47C3351F48EBC0A9A556D339935F26DE846B"],
  ["emberline.mp4", "WhatsApp Video 2026-12-17 at 1.36.52 PM (2).mp4", 10.85, "848x478", 2302837, "964B7F4B67926C3C6E2CE5BA3A8B90D646246E028BB69D5FCC4F917C928AD433"],
  ["gilded-lattice.mp4", "WhatsApp Video 2026-12-17 at 1.36.54 PM (2).mp4", 10.38, "478x850", 2223402, "2E98EF2DDE48C633EE3C8831108A36F8C013DA4EB30B13D4026DEFA55664FAE3"],
  ["golden-hour.mp4", "WhatsApp Video 2026-12-17 at 1.36.51 PM (2).mp4", 11.45, "848x478", 2424217, "BCD27B702F882EADDF81D0771B6FB3155D97C768E17978A4AEC037134C95604F"],
  ["halo-cut.mp4", "WhatsApp Video 2026-12-17 at 1.36.54 PM.mp4", 10.61, "478x850", 2272549, "A593037F514A74868DF76B168212EF0E35703C5395BE28479138870F55AFA82C"],
  ["heirloom-i.mp4", "WhatsApp Video 2026-12-17 at 1.36.51 PM (1).mp4", 12.75, "848x478", 2709100, "DAC37943741C1265E0A51AE371066569F5155C97FEAB8094021BB6781C894C6B"],
  ["imperial-script.mp4", "WhatsApp Video 2026-12-17 at 1.36.55 PM (2).mp4", 8.13, "848x480", 1569810, "7C30526B65D54B66658E65A4EB9F42816076AC410F7E5CD974F2ECB4C6EE595B"],
  ["lotus-ember.mp4", "WhatsApp Video 2026-12-17 at 1.36.54 PM (3).mp4", 13.42, "478x850", 2861661, "8D9B95B5C06B504FF3038D78F98F864DFF816CD83EA3528EFE68BF14E7F6525F"],
  ["lotus-line.mp4", "WhatsApp Video 2026-12-17 at 1.36.49 PM.mp4", 14.43, "478x850", 3118554, "B46AE23B6A03BBF962C672961EEBEEED69D5940CC3F954CF6D6BC7FD297125F8"],
  ["maharaja-crest.mp4", "WhatsApp Video 2026-12-17 at 1.36.51 PM (3).mp4", 8.84, "848x478", 1863264, "C5E44F231B956DDB2E39308C3762BDE63DE99AF1FC3CDDDCFEA5932D8920B73A"],
  ["meridian.mp4", "WhatsApp Video 2026-12-17 at 1.36.48 PM.mp4", 10.31, "478x850", 2231735, "A1DFC2274BE66E2A92E26342851E9C9F7A07B486E0A863DE5384D93B52268B6C"],
  ["midnight-orbit.mp4", "WhatsApp Video 2026-12-17 at 1.36.53 PM (1).mp4", 11.85, "478x850", 2526570, "C8CFCEB12CF3EEC47998DB6212DB49AF5D69C75952BA395625280DC760BE2473"],
  ["monarch-atlas.mp4", "WhatsApp Video 2026-12-17 at 1.36.58 PM (1).mp4", 6.06, "848x480", 1140994, "A6A2F5B0F02129F094F5188EF7DCB1873986706617C101F33249CDBDE8A7AAED"],
  ["monsoon-bloom.mp4", "WhatsApp Video 2026-12-17 at 1.36.57 PM (1).mp4", 9.52, "848x480", 1799999, "7E679832D4C43FE29AF66BE7D658E1C901C417619DE2AD62F057D9BDED273B92"],
  ["moonlit-brass.mp4", "WhatsApp Video 2026-12-17 at 1.36.56 PM (1).mp4", 6.22, "848x480", 1222618, "EEC957209CAD8165B24F6F68D9D04C9A1220F286E548B0FCCCC3181F5B0E9366"],
  ["night-bloom.mp4", "WhatsApp Video 2026-12-17 at 1.36.50 PM.mp4", 6.53, "848x478", 1357886, "E7C85FA856E67021A0AC6797276A525EAC6C5373340C4DFA7D57634B5BE1024F"],
  ["nizam-relic.mp4", "WhatsApp Video 2026-12-17 at 1.36.58 PM.mp4", 5.09, "848x480", 984300, "A3B9547286DC1B92FEA9486E03C43CD1104133EBB6BE3B14335D4EB0FF3978BD"],
  ["nocturne-crest.mp4", "WhatsApp Video 2026-12-17 at 1.36.59 PM.mp4", 7.06, "848x480", 1330021, "0D5735DAEFC57785C7582CB48266C25528FC905CDDA796C8158BEB78D9E15B4F"],
  ["obsidian-one.mp4", "WhatsApp Video 2026-12-17 at 1.36.15 PM.mp4", 13.12, "478x850", 2797500, "DE241A2290E5FDE8980FCC00467ADF8992CBFD4F113B0DF8E1C0DCB2D9238693"],
  ["opal-trace.mp4", "WhatsApp Video 2026-12-17 at 1.36.55 PM (1).mp4", 10.5, "848x480", 1999164, "12C575B34CCF1CF8FF0F297F6AA683284A00D65961B103B4C3E77BBAB7D6D3FD"],
  ["panthera.mp4", "WhatsApp Video 2026-12-17 at 1.36.51 PM.mp4", 11.82, "848x478", 2502548, "844BD611F02C1C7268434794C30AB011505B5DA1AA887303AB9BC47777485CA6"],
  ["phoenix-rise.mp4", "WhatsApp Video 2026-12-17 at 1.36.56 PM (2).mp4", 8.52, "848x480", 1630171, "8DD6F67A4711145C91A931DA50148D7B88E2664F3B259297FFBF1B9CCD4D6163"],
  ["quiet-gold.mp4", "WhatsApp Video 2026-12-17 at 1.36.17 PM.mp4", 8.2, "478x850", 1747121, "C63DE76A747754B79BA43BD4E8E5BDF71C793717194DC79ADDF111C7B0E91DD2"],
  ["royal-ember.mp4", "WhatsApp Video 2026-12-17 at 1.36.57 PM (3).mp4", 3.6, "848x480", 690455, "8B50D640AA6E061FC40CD15B3941F13E20A99C9441A3673222A5163623C3FDE0"],
  ["sable-crest.mp4", "WhatsApp Video 2026-12-17 at 1.36.53 PM (2).mp4", 15.5, "478x850", 3300674, "CE313F0F188557230697544672ACF84BACECBC47CF0C7B1E3525180241B03803"],
  ["saffron-grid.mp4", "WhatsApp Video 2026-12-17 at 1.36.49 PM (1).mp4", 11.25, "478x850", 2404438, "5F6E64FB4B1B34090DA368E9464247F716B8F7BA84DF5E67E88FDFDF4AB21EB3"],
  ["saffron-seal.mp4", "WhatsApp Video 2026-12-17 at 1.36.55 PM.mp4", 12.62, "478x850", 2668497, "DBCB428D3746EE0EE2D2053CCBF5323361C8A56ACFAC96FD501243DFB8C6EB26"],
  ["solar-crown.mp4", "WhatsApp Video 2026-12-17 at 1.36.56 PM.mp4", 8.2, "848x480", 1577773, "EB1B3857B9EBDC14CAE582102805251B017896ED45780F3E830050E0C86473BD"],
  ["solstice.mp4", "WhatsApp Video 2026-12-17 at 1.36.50 PM (1).mp4", 9.88, "478x850", 2096744, "00F48D5379912B5EA91305CA679C4CC7A8A34BD64FEAA706257172FD0A854098"],
  ["temple-gold.mp4", "WhatsApp Video 2026-12-17 at 1.36.59 PM (1).mp4", 6.73, "848x480", 1276446, "E9C0929C95E3E475A22B50154425E03530E9EB4FAE21C2DD558620CC61402505"],
  ["the-monogram.mp4", "WhatsApp Video 2026-12-17 at 1.36.49 PM (2).mp4", 12.35, "478x850", 2640002, "EEC02FEA2B10CAB1AF139011D3BBE007B4B019B3D505F1723238E87A38A854D9"]
];

const videoByName = new Map(VIDEO_FILES.map(([file, archiveFile, seconds, resolution, bytes, sha256]) => [file, {
  file: `videos/${file}`, archiveFile, durationSeconds: seconds, resolution, bytes, sha256,
  duplicateHashStatus: "unique SHA-256"
}]));
const video = (file) => videoByName.get(file) || null;
const photo = (file, alt) => ({ file, alt });
const matched = (id, name, image, imageAlt, summary, description, primaryFile, options = {}) => ({
  id, name, status: "matched", priceLabel: "Price on Request", image, imageAlt, summary, description,
  primaryVideo: video(primaryFile) ? { ...video(primaryFile), view: "Primary angle" } : null,
  additionalVideos: (options.additionalFiles || []).map(video).filter(Boolean).map((item) => ({ ...item, view: "Alternate angle" })),
  galleryImages: options.galleryImages || [], matchConfidence: options.confidence || "high",
  duplicateWarnings: options.duplicateWarnings || [], missingAssetWarnings: []
});
const pending = (id, name, reason) => ({
  id, name, status: "pending", priceLabel: "Price on Request", image: null, imageAlt: "",
  summary: "Product photo and video match pending.", description: "",
  primaryVideo: null, additionalVideos: [], galleryImages: [], matchConfidence: "needs owner confirmation",
  duplicateWarnings: [reason], missingAssetWarnings: ["No distinct product media match is confirmed for this proposed listing."]
});
const pendingWithMedia = (id, name, reason, options = {}) => ({
  ...pending(id, name, reason),
  image: options.image || null,
  imageAlt: options.imageAlt || "",
  galleryImages: options.galleryImages || [],
  primaryVideo: video(options.primaryFile) ? { ...video(options.primaryFile), view: "Pending identification" } : null,
  additionalVideos: (options.additionalFiles || []).map(video).filter(Boolean).map((item) => ({ ...item, view: "Pending identification" }))
});

// These records are the catalogue and the media manifest in one place.
window.PRODUCTS = [
  matched("AG-001", "Emerald Serpent", "images/source-photos/source-19.jpeg", "Handmade lighter with an emerald green serpent wrapped around a warm brown sculpted case", "A green serpent winds around a warm brown sculpted case.", "An emerald green serpent winds around a warm brown lighter case, with raised scales and yellow accents.", "obsidian-one.mp4", { additionalFiles: ["monsoon-bloom.mp4"], galleryImages: [photo("images/source-photos/source-23.jpeg", "Side angle of the emerald serpent lighter"), photo("images/source-photos/source-24.jpeg", "Alternate side of the emerald serpent lighter")], duplicateWarnings: ["The original second clip was removed; monsoon-bloom.mp4 was matched from AG-016 by its green serpent and copper body."] }),
  matched("AG-002", "Golden Minion", "images/source-photos/source-04.jpeg", "Yellow and blue one-eyed cartoon character sculpted around a lighter", "A bright yellow and blue one-eyed cartoon character.", "A yellow and blue one-eyed character is sculpted around the lighter body, with a raised copper-coloured side detail.", "solstice.mp4", { confidence: "high" }),
  matched("AG-003", "Lime Pop", "images/source-photos/source-17.jpeg", "Side view of a green sculpted lighter with yellow and white character details", "A bright green sculpted body with raised yellow and dark details.", "A vivid green lighter with raised round details and small yellow accents.", "temple-gold.mp4", { galleryImages: [photo("images/source-photos/source-36.jpeg", "Alternate side of the green sculpted lighter with raised yellow details")], duplicateWarnings: ["temple-gold.mp4 and the transferred source-36.jpeg photo visually match this green sculpted lighter."] }),
  pending("AG-004", "Bronze Relic", "A bronze ornamental clip resembles the Golden Spiral and Copper Renaissance designs; a separate lighter is not confirmed."),
  matched("AG-005", "Midnight Bloom", "images/source-photos/source-53.jpeg", "Handmade lighter decorated with raised red roses and green leaves", "Raised red roses and green leaves on a dark case.", "Raised red roses and green leaves cover the dark lighter body.", "meridian.mp4", { confidence: "high" }),
  pending("AG-006", "Minion Sidekick", "The Minion clips appear to show one lighter; this name has no separate confirmed piece."),
  matched("AG-007", "Sapphire Skull", "images/product-26.jpg", "Blue skull lighter with metallic sculpted details", "A blue skull with raised details and a metallic finish.", "A sculpted blue skull lighter with raised facial details and metallic accents.", "saffron-seal.mp4", { confidence: "high" }),
  matched("AG-008", "Golden Floral Skull", "images/product-12.jpg", "Gold skull face framed by red roses and green leaves on a dark lighter", "A gold skull face sits among red roses and green leaves.", "A gold-toned skull face is framed by raised red roses and green leaves on a dark lighter body.", "panthera.mp4", { confidence: "high" }),
  matched("AG-009", "Crimson Kiss", "images/source-photos/source-07.jpeg", "Black lighter with sculpted red lips and a pink tongue", "Sculpted red lips and a pink tongue on a dark case.", "A dark lighter body with raised red lips, white teeth, and a pink tongue.", "cobra-coil.mp4", { galleryImages: [photo("images/source-photos/source-50.jpeg", "Side view of the sculpted lips lighter")] }),
  matched("AG-010", "Azure Whirl", "images/source-photos/source-46.jpeg", "Blue lighter with raised swirling lines", "Raised blue swirls cover the lighter body.", "A deep blue lighter with raised swirling lines and a glossy finish.", "phoenix-rise.mp4", { galleryImages: [photo("images/source-photos/source-52.jpeg", "Reverse side of the blue swirl lighter")] }),
  matched("AG-011", "Golden Trident", "images/source-photos/source-02.jpeg", "Blue lighter with an ornate raised gold vertical motif", "An ornate gold motif stands out against a deep blue case.", "A blue lighter decorated with a raised gold-toned vertical motif and small ornamental details.", "quiet-gold.mp4", { confidence: "high" }),
  matched("AG-012", "Rose Empress", "images/source-photos/source-05.jpeg", "Blue medallion framed by sculpted red and green roses on a lighter", "A blue centre medallion framed by red roses.", "A blue oval medallion with a small star detail is surrounded by raised red roses and green leaves.", "classic-no-4.mp4", { confidence: "high" }),
  matched("AG-013", "Verdant Skull", "images/source-photos/source-03.jpeg", "Skull surrounded by raised blue roses and green leaves", "A sculpted skull framed by blue roses and green leaves.", "A skull motif is surrounded by raised blue roses and green leaves on the lighter body.", "monarch-atlas.mp4", { galleryImages: [photo("images/source-photos/source-09.jpeg", "Alternate side of the floral skull lighter")] }),
  matched("AG-014", "Crowned Skull", "images/source-photos/source-32.jpeg", "Gold skull lighter with green sculpted details", "A gold skull with raised sculpted details.", "A gold-toned skull lighter with deep-set eye details and raised ornamentation.", "celestial-09.mp4", { additionalFiles: ["halo-cut.mp4"], galleryImages: [photo("images/source-photos/source-35.jpeg", "Side view of the gold skull lighter with green details")], duplicateWarnings: ["halo-cut.mp4 was visually matched from AG-011 to this gold skull with green sculpted details."] }),
  matched("AG-015", "Pop Art Muse", "images/source-photos/source-42.jpeg", "Lighter with a colourful sculpted portrait of a woman", "A colourful sculpted portrait with painted facial detail.", "A lighter featuring a colourful, sculpted portrait of a woman on the case.", "atlas-black.mp4", { confidence: "high" }),
  matched("AG-016", "Monster Grin", null, "", "A green character with large eyes and a wide grin.", "A bright green monster face with large eyes and raised teeth.", null, { confidence: "needs owner confirmation" }),
  matched("AG-017", "Emerald Monster", "images/product-15.jpg", "Green sculpted monster character with raised facial details", "A small green character with raised facial details.", "A dark green sculpted character lighter with raised eye and facial details.", "maharaja-crest.mp4", { additionalFiles: ["gilded-lattice.mp4"], duplicateWarnings: ["gilded-lattice.mp4 was matched from AG-003 by its green monster face and yellow eye details."] }),
  matched("AG-018", "Crimson Hood", "images/product-23.jpg", "Pale skull face inside a red hood with gold star details", "A pale skull face peeks out from a red hood with gold stars.", "A pale sculpted skull face sits inside a red hood, with raised gold star details across the lighter body.", "deccan-maze.mp4", { confidence: "high" }),
  matched("AG-019", "Golden Spiral", "images/source-photos/source-13.jpeg", "Black lighter with raised gold spiral ornamentation", "Raised gold scrolls and spiral details on a dark case.", "A dark lighter decorated with raised gold scrollwork and rounded spiral details.", "lotus-line.mp4", { confidence: "high" }),
  matched("AG-020", "Serpent Eye", "images/source-photos/source-31.jpeg", "Yellow and green sculpted serpent lighter with a prominent blue eye", "A sculpted yellow serpent design with a prominent eye.", "A yellow and green serpent-shaped lighter with a large blue eye and red accent lines.", "sable-crest.mp4", { galleryImages: [photo("images/source-photos/source-49.jpeg", "Alternate angle of the serpent eye lighter")], confidence: "high" }),
  pending("AG-021", "Royal Azure", "The blue and gold clips appear to show one lighter already listed as Golden Trident."),
  matched("AG-022", "Blue-Eyed Muse", "images/source-photos/source-48.jpeg", "Pink character lighter with one large blue eye", "A pink sculpted character face with a large blue eye.", "A colourful pink character lighter with an oversized blue eye and painted facial details.", "aster-collector.mp4", { confidence: "high" }),
  matched("AG-023", "Emerald Skull", "images/product-18.jpg", "Gold skull face with dark green sculpted accents on a lighter", "A gold skull face with green sculpted accents.", "A gold-toned skull face with dark green sculpted accents appears on the lighter body.", "emberline.mp4", { confidence: "high" }),
  pending("AG-024", "Floral Skull", "The floral skull clips appear to show the same lighter already listed as Verdant Skull."),
  matched("AG-025", "Golden Medallion", "images/source-photos/source-43.jpeg", "Gold oval medallion framed by raised scrollwork on a dark lighter", "A gold oval medallion sits inside raised scrollwork.", "A gold-toned oval medallion is framed by raised ornamental scrollwork on the dark lighter body.", null, { confidence: "needs owner confirmation" }),
  matched("AG-026", "Rosebound Skull", "images/source-photos/source-34.jpeg", "White skull lighter wearing a pink and blue cap", "A white skull character with a colourful cap.", "A white skull character with black teeth and a bright pink and blue cap detail.", "lotus-ember.mp4", { confidence: "high" }),
  pending("AG-027", "Verdant Reaper", "The gold skull clips appear to show one lighter already listed as Crowned Skull."),
  pending("AG-029", "Crimson Serpent", "No separate crimson serpent lighter was confirmed; serpent clips are grouped under the matching designs above."),
  matched("AG-030", "Royal Medallion", "images/source-photos/source-30.jpeg", "Blue and gold ornamental lighter with a red oval centre", "A red centre medallion on an ornate blue and gold body.", "An ornate blue lighter with raised gold details framing a red oval centre.", "the-monogram.mp4", { confidence: "high" }),
  matched("AG-031", "Golden Baroque", "images/product-09.jpg", "Horizontal view of a red, black, and gold ornate lighter", "A dense red and gold ornament on a dark case.", "A richly coloured raised pattern in red, black, and gold across the lighter body.", "night-bloom.mp4"),
  matched("AG-032", "Copper Renaissance", "images/source-photos/source-58.jpeg", "Copper-toned lighter with raised ornamental scrollwork", "Copper-coloured sculpted scrollwork across the case.", "A copper-toned lighter with raised, curling ornamental details.", "nocturne-crest.mp4", { galleryImages: [photo("images/source-photos/source-15.jpeg", "Alternate view of the copper sculpted lighter")] }),
  matched("AG-033", "Scarlet Initial", "images/source-photos/source-20.jpeg", "Red letter A over a black and gold patterned lighter", "A bold red letter A sits over a dark patterned case.", "A red letter A is raised over a black and gold patterned lighter body.", "deccan-etch.mp4", { confidence: "high" }),
  pending("AG-034", "Sapphire Garden", "The blue swirl clips appear to show one lighter already listed as Azure Whirl."),
  pending("AG-035", "Crimson Bouquet", "The red rose clip appears to show one lighter already listed as Midnight Bloom."),
  pending("AG-036", "Sacred Om", "The blue and gold motif clips appear to show one lighter already listed as Golden Trident."),
  pending("AG-037", "Woodland Serpent", "The serpent clips appear to show one lighter already listed as Emerald Serpent."),
  pending("AG-038", "Celestial Bloom", "The floral medallion clip appears to show one lighter already listed as Rose Empress."),
  matched("AG-039", "Golden Heritage", "images/product-07.jpg", "Gold oval medallion framed by ornate raised detail on a lighter", "A gold oval medallion inside an ornate frame.", "An oval gold-toned medallion sits inside raised scrollwork on a dark lighter body.", "saffron-grid.mp4"),
  matched("AG-040", "Midnight Ornament", "images/source-photos/source-06.jpeg", "Purple and gold raised ornamental scrollwork on a lighter", "Purple raised scrollwork with gold-toned detail.", "A dark purple lighter with raised ornamental curls and gold-toned accents.", "moonlit-brass.mp4", { confidence: "high" }),
  pendingWithMedia("AG-041", "Pending Identification – AG-041", "A pink and gold sculpted lighter has no confirmed match in the existing catalogue.", { image: "images/source-photos/source-11.jpeg", imageAlt: "Pink lighter with a raised gold figure and dark decorative spots" }),
  pendingWithMedia("AG-042", "Pending Identification – AG-042", "A green two-eyed monster lighter has no confirmed match in the existing catalogue.", { image: "images/source-photos/source-33.jpeg", imageAlt: "Green monster lighter with two raised yellow eyes and a wide toothy grin" }),
  pendingWithMedia("AG-043", "Pending Identification – AG-043", "A black lighter with raised gold sculpted detail has no confirmed match in the existing catalogue.", { primaryFile: "solar-crown.mp4" }),
  pendingWithMedia("AG-044", "Pending Identification – AG-044", "A blue lighter with a raised gold motif appears distinct from the current Golden Trident listing and has no confirmed match.", { image: "images/source-photos/source-54.jpeg", imageAlt: "Blue lighter with a raised gold figure and wheel motifs", primaryFile: "midnight-orbit.mp4" })
];

// The array above is also the structured media manifest used by the site.
window.PRODUCT_MEDIA_MANIFEST = window.PRODUCTS;
