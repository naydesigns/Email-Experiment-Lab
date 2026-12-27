// Draft translations of the stock wording, keyed by the English text. Not reviewed by a translator.
const LANGS=[{k:'en',n:'English'},{k:'de',n:'German'},{k:'fr',n:'French'},{k:'ja',n:'Japanese'}];
const I18N={
'Your Oakhollow order #48213 is confirmed':['Ihre Oakhollow Bestellung #48213 ist bestätigt','Votre commande Oakhollow #48213 est confirmée','Oakhollowのご注文 #48213 が確定しました'],
'Two items, $1,619.00. Thank you for your order.':['Zwei Artikel, $1,619.00. Danke für Ihre Bestellung.','Deux articles, $1,619.00. Merci pour votre commande.','2点、$1,619.00。ご注文ありがとうございます。'],
'Here is your delivery plan and what happens next.':['Ihr Lieferplan und die nächsten Schritte.','Votre livraison prévue et la suite des étapes.','お届け予定と今後の流れをご案内します。'],
'Thanks, Dana. Your order is confirmed.':['Danke, Dana. Ihre Bestellung ist bestätigt.','Merci, Dana. Votre commande est confirmée.','Dana様、ご注文が確定しました。'],
'We will email you again when it ships.':['Wir schreiben Ihnen wieder, sobald sie versendet wird.','Nous vous écrirons de nouveau dès son expédition.','発送時にあらためてメールでお知らせします。'],
'Order #48213':['Bestellung #48213','Commande #48213','ご注文 #48213'],
'Linen sofa, three seats':['Leinensofa, drei Sitze','Canapé en lin, trois places','リネンソファ 3人掛け'],
'Walnut side table':['Beistelltisch aus Nussbaum','Table d’appoint en noyer','ウォールナットのサイドテーブル'],
'Quantity 1':['Menge 1','Quantité 1','数量 1'],'Freight delivery':['Speditionslieferung','Livraison par transporteur','大型配送料'],'Total':['Gesamt','Total','合計'],
'Ordered':['Bestellt','Commandé','ご注文'],'Packed':['Verpackt','Emballé','梱包'],'On the truck':['Unterwegs','En route','配送中'],'At your door':['Bei Ihnen','Chez vous','お届け'],
'Ottoman':['Hocker','Pouf','オットマン'],'Floor lamp':['Stehlampe','Lampadaire','フロアランプ'],'Wool throw':['Wolldecke','Plaid en laine','ウールスロー'],
'Your delivery plan':['Ihr Lieferplan','Votre livraison','お届け予定'],
'Two people will bring your sofa inside between January 14 and 16. We will call the day before to agree a two-hour window.':['Zwei Personen bringen Ihr Sofa zwischen dem 14. und 16. Januar ins Haus. Am Vortag rufen wir an und vereinbaren ein Zeitfenster von zwei Stunden.','Deux personnes installeront votre canapé chez vous entre le 14 et le 16 janvier. Nous vous appellerons la veille pour convenir d’un créneau de deux heures.','1月14日から16日の間に、2名でソファを室内までお運びします。前日にお電話で、2時間単位のお届け時間をご相談します。'],
'Your payment plan':['Ihr Zahlungsplan','Votre échéancier','お支払い予定'],
'Four monthly payments, with no interest and no fees. The first was taken today.':['Vier Monatsraten ohne Zinsen und Gebühren. Die erste wurde heute abgebucht.','Quatre mensualités, sans intérêts ni frais. La première a été prélevée aujourd’hui.','毎月1回、計4回のお支払いです。金利・手数料はかかりません。初回分は本日お支払い済みです。'],
'Returns and warranty':['Rückgabe und Garantie','Retours et garantie','返品と保証'],
'Change your mind within 30 days of delivery and we will collect it. The frame is covered for 10 years.':['Sie können es sich bis 30 Tage nach der Lieferung anders überlegen, wir holen das Möbel ab. Auf das Gestell gilt eine Garantie von 10 Jahren.','Vous avez 30 jours après la livraison pour changer d’avis, et nous venons le reprendre. La structure est garantie 10 ans.','お届けから30日以内なら返品を承り、引き取りに伺います。フレームは10年間保証します。'],
'Questions about your order?':['Fragen zu Ihrer Bestellung?','Une question sur votre commande ?','ご注文についてのご質問'],
'Reply to this email and a person will answer.':['Antworten Sie auf diese E-Mail. Ein Mensch antwortet Ihnen.','Répondez à cet e-mail, une personne vous répondra.','このメールにご返信ください。担当者がお答えします。'],
'Follow your delivery in the app':['Verfolgen Sie Ihre Lieferung in der App','Suivez votre livraison dans l’appli','アプリで配送状況を確認'],
'See where your sofa is, change the delivery day and keep your receipt in one place.':['Sehen Sie, wo Ihr Sofa ist, ändern Sie den Liefertag und behalten Sie die Rechnung griffbereit.','Voyez où se trouve votre canapé, changez le jour de livraison et gardez votre reçu au même endroit.','ソファの現在地の確認、お届け日の変更、領収書の保管がまとめてできます。'],
'Get the app':['App herunterladen','Télécharger l’appli','アプリを入手'],
'Goes well with your sofa':['Passt gut zu Ihrem Sofa','S’accorde avec votre canapé','ソファによく合うアイテム'],
'Same linen, same walnut. Add them now and they arrive on the same truck.':['Gleiches Leinen, gleicher Nussbaum. Jetzt hinzufügen, und alles kommt mit derselben Lieferung.','Même lin, même noyer. Ajoutez-les maintenant, ils arriveront avec la même livraison.','同じリネン、同じウォールナット。今追加すると、同じ便でお届けします。'],
'See the pieces':['Stücke ansehen','Voir les articles','アイテムを見る'],
'$100 off your next order':['$100 Rabatt auf Ihre nächste Bestellung','$100 de remise sur votre prochaine commande','次回のご注文が$100割引'],
'Use code OAK100 on orders over $500 in the next 60 days.':['Mit dem Code OAK100 bei Bestellungen über $500 in den nächsten 60 Tagen.','Avec le code OAK100, dès $500 d’achat, pendant les 60 prochains jours.','60日以内に$500を超えるご注文でコードOAK100をご利用ください。'],
'Use my $100':['$100 einlösen','Utiliser mes $100','$100割引を使う'],
'Give $50, get $50':['$50 schenken, $50 erhalten','Offrez $50, recevez $50','お友達に$50、あなたにも$50'],
'Send a friend $50 off their first order. You get the same when they buy.':['Schenken Sie Freunden $50 Rabatt auf die erste Bestellung. Nach deren Kauf erhalten Sie dasselbe.','Offrez $50 de remise sur une première commande. Vous recevrez autant après l’achat.','お友達の初回注文が$50割引に。ご購入後、あなたにも同額を差し上げます。'],
'Send the gift':['Geschenk senden','Envoyer le cadeau','ギフトを送る']};
/* new wording translated by Claude is kept in this browser */
const LI={de:0,fr:1,ja:2};let TRX={};try{TRX=JSON.parse(localStorage.getItem('email-lab-tr'))||{}}catch{}
const tr=(l,t)=>l=='en'||!t.trim()?t:Object.hasOwn(I18N,t)?I18N[t][LI[l]]:typeof TRX[l]?.[t]=='string'?TRX[l][t]:null;
function keepTr(l,m){TRX[l]={...TRX[l],...m};try{localStorage.setItem('email-lab-tr',JSON.stringify(TRX))}catch{}}
