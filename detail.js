const sinners = {
  "yi-sang": { name:"Yi Sang", number:"SINNER NO. 01", description:"สมาชิกผู้เงียบขรึมและช่างครุ่นคิด", group:"The Sinners", affiliation:"Limbus Company", story:"Yi Sang เป็นหนึ่งในคนบาปทั้งสิบสองที่เดินทางไปกับ Limbus Company หน้านี้แนะนำตัวละครอย่างย่อ โดยไม่เปิดเผยประวัติส่วนตัวหรือเหตุการณ์สำคัญของเนื้อเรื่อง", caption:"คนบาปผู้เงียบขรึมและช่างครุ่นคิด", related:["faust","don-quixote"] },
  "faust": { name:"Faust", number:"SINNER NO. 02", description:"ผู้มีความรู้และเป็นส่วนหนึ่งของการเดินทาง", group:"The Sinners", affiliation:"Limbus Company", story:"Faust ร่วมเดินทางไปกับกลุ่มและมีความเกี่ยวข้องกับความรู้และการวิเคราะห์ เนื้อหานี้ตั้งใจหลีกเลี่ยงการเปิดเผยรายละเอียดสำคัญของตัวละคร", caption:"คนบาปผู้เปี่ยมด้วยความรู้", related:["yi-sang","meursault"] },
  "don-quixote": { name:"Don Quixote", number:"SINNER NO. 03", description:"ผู้เปี่ยมพลังและได้รับแรงบันดาลใจจากอุดมคติแห่งวีรบุรุษ", group:"The Sinners", affiliation:"Limbus Company", story:"Don Quixote นำความกระตือรือร้นและอุดมการณ์อันแรงกล้ามาสู่กลุ่ม คำแนะนำนี้จึงสั้นและหลีกเลี่ยงการสปอยล์", caption:"คนบาปผู้เปี่ยมพลัง", related:["ryoshu","hong-lu"] },
  "ryoshu": { name:"Ryōshū", number:"SINNER NO. 04", description:"ศิลปินผู้มีมุมมองเฉียบคมและไม่ประนีประนอม", group:"The Sinners", affiliation:"Limbus Company", story:"Ryōshū เป็นหนึ่งในคนบาปบนรถบัสเมฟิสโตเฟเลส ข้อมูลนี้เป็นเพียงคำแนะนำทั่วไป ไม่ใช่ประวัติโดยละเอียด", caption:"ศิลปินผู้มีมุมมองเฉียบคม", related:["don-quixote","meursault"] },
  "meursault": { name:"Meursault", number:"SINNER NO. 05", description:"สมาชิกผู้สุขุมและช่างสังเกต", group:"The Sinners", affiliation:"Limbus Company", story:"Meursault เป็นสมาชิกของกลุ่มเดินทาง ข้อมูลสั้น ๆ นี้เน้นบทบาทในทีมมากกว่ารายละเอียดเฉพาะของเนื้อเรื่อง", caption:"คนบาปผู้สุขุมและช่างสังเกต", related:["faust","hong-lu"] },
  "hong-lu": { name:"Hong Lu", number:"SINNER NO. 06", description:"ผู้มีความอยากรู้อยากเห็นและมุมมองไม่เหมือนใคร", group:"The Sinners", affiliation:"Limbus Company", story:"Hong Lu ร่วมออกเดินทางในฐานะหนึ่งในคนบาปทั้งสิบสอง เนื้อหานี้ไม่กล่าวถึงประวัติส่วนตัวหรือสปอยล์เนื้อเรื่อง", caption:"คนบาปผู้ช่างสงสัย", related:["don-quixote","ishmael"] },
  "heathcliff": { name:"Heathcliff", number:"SINNER NO. 07", description:"คนบาปผู้พูดตรงและอารมณ์ร้อน", group:"The Sinners", affiliation:"Limbus Company", story:"Heathcliff เป็นหนึ่งในสมาชิกสำคัญของกลุ่ม คำอธิบายนี้แนะนำตัวละครโดยไม่กล่าวถึงเหตุการณ์ในภายหลัง", caption:"คนบาปผู้พูดตรงและอารมณ์ร้อน", related:["ishmael","rodion"] },
  "ishmael": { name:"Ishmael", number:"SINNER NO. 08", description:"ผู้ยึดหลักความเป็นจริงและผ่านประสบการณ์มาไม่น้อย", group:"The Sinners", affiliation:"Limbus Company", story:"Ishmael เดินทางไปกับเหล่าคนบาปบนรถบัสเมฟิสโตเฟเลส ข้อมูลของเธอจะกล่าวในภาพรวมเพื่อหลีกเลี่ยงการเปิดเผยพัฒนาการของเนื้อเรื่อง", caption:"คนบาปผู้ยึดหลักความเป็นจริง", related:["heathcliff","sinclair"] },
  "rodion": { name:"Rodion", number:"SINNER NO. 09", description:"ผู้เข้ากับคนง่ายและมีบุคลิกโดดเด่น", group:"The Sinners", affiliation:"Limbus Company", story:"Rodion เป็นหนึ่งในกลุ่มสมาชิกทั้งสิบสอง เว็บไซต์นี้นำเสนอเพียงคำแนะนำสั้น ๆ และไม่ลงลึกถึงเรื่องราวเบื้องหลัง", caption:"คนบาปผู้เข้ากับคนง่าย", related:["sinclair","gregor"] },
  "sinclair": { name:"Sinclair", number:"SINNER NO. 10", description:"ผู้เก็บตัวที่กำลังค้นหาตำแหน่งของตนในกลุ่ม", group:"The Sinners", affiliation:"Limbus Company", story:"Sinclair เป็นหนึ่งในคนบาปที่ร่วมเดินทาง หน้านี้นำเสนอข้อมูลในภาพรวมและไม่มีการเปิดเผยจุดสำคัญของเนื้อเรื่อง", caption:"คนบาปผู้เก็บตัว", related:["rodion","outis"] },
  "outis": { name:"Outis", number:"SINNER NO. 11", description:"ผู้มีระเบียบวินัยและความคิดเชิงกลยุทธ์", group:"The Sinners", affiliation:"Limbus Company", story:"Outis เป็นสมาชิกของกลุ่มเดินทาง ข้อมูลภาพรวมนี้ตั้งใจเขียนให้กระชับและไม่ลงรายละเอียดประวัติตัวละคร", caption:"คนบาปผู้มีระเบียบวินัย", related:["gregor","yi-sang"] },
  "gregor": { name:"Gregor", number:"SINNER NO. 12", description:"สมาชิกผู้ดูเหนื่อยล้าแต่เอาตัวรอดเก่ง", group:"The Sinners", affiliation:"Limbus Company", story:"Gregor ร่วมเดินทางไปกับเหล่าคนบาป คำแนะนำนี้กล่าวถึงภาพรวมและหลีกเลี่ยงการเปิดเผยรายละเอียดของเนื้อเรื่อง", caption:"คนบาปผู้มีไหวพริบ", related:["outis","rodion"] }
};
const id = new URLSearchParams(window.location.search).get("id") || "yi-sang";
const sinner = sinners[id];
function showSinner(item) {
  document.title = item.name + " | Limbus Company";
  document.querySelectorAll("[data-field]").forEach(el => {
    const key = el.dataset.field;
    if (item[key] !== undefined) el.textContent = item[key];
  });
  const image = document.querySelector("#detail-image");
  const portrait = `assets/images/sinners/${id}.png`;
  image.src = portrait;
  image.alt = item.name;
  item.related.forEach((relatedId, index) => {
    const related = sinners[relatedId];
    const suffix = index === 0 ? "" : "-2";
    document.querySelector("#related-link" + suffix).href = "detail.html?id=" + relatedId;
    document.querySelector("#related-image" + suffix).src = `assets/images/sinners/${relatedId}.png`;
    document.querySelector("#related-name" + suffix).textContent = related.name;
    document.querySelector("#related-caption" + suffix).textContent = related.caption;
  });
}
if (sinner) showSinner(sinner);
else {
  document.querySelector("#detail-content").hidden = true;
  document.querySelector("#not-found").hidden = false;
  document.title = "Not found | Limbus Company";
}
