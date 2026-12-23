export const models=[
  ['E616b','Black',40,'1.png?v=1789583275','black'],
  ['E616g','Grey',40,'2.png?v=1789583276','grey'],
  ['R831','Blue','36 / 40','ChatGPT_Image_May_10_2026_12_41_05_PM.png?v=1789583274','blue'],
  ['R831j','Blue',40,'ChatGPT_Image_Jun_13_2026_01_30_25_PM.png?v=1789583278','desk'],
  ['R831v','Green',40,'ChatGPTImageJun1_2026_06_54_01PM.png?v=1789583280','rotor'],
  ['R831w','White',40,'ChatGPTImageJun1_2026_06_57_21PM.png?v=1789583279','atelier'],
  ['R831mp','Pink',36,'ChatGPT_Image_Jun_1_2026_06_39_51_PM.png?v=1789583283','rose'],
  ['R831mv','Green',36,'ChatGPT_Image_Jun_1_2026_07_13_40_PM.png?v=1789583284','green'],
  ['R831mw','White',36,'ChatGPTImageJun1_2026_06_43_05PM.png?v=1789583281','rotor']
].map(([id,color,size,path,detail])=>({
  id,color,size,detail,series:id.slice(0,4),price:id.startsWith('E')?360:320,
  secondsHand:id.startsWith('E616')?'Gold':'Silver',
  type:id.startsWith('R831m')?'her':'him',
  original:'https://tekhen.es/cdn/shop/files/'+path+'&width=1000'
}))
export const email='tekhenwatches@gmail.com'
