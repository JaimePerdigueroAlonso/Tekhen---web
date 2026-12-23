export const models=[
  ['E616b','Black',40,'1.png?v=1789583275','black'],
  ['E616g','Grey',40,'2.png?v=1789583276','grey'],
  ['R831','Blue',36,'ChatGPT_Image_May_10_2026_12_41_05_PM.png?v=1789583274','blue'],
  ['R831j','Blue',40,'ChatGPT_Image_Jun_13_2026_01_30_25_PM.png?v=1789583278','desk'],
  ['R831V','Green',40,'ChatGPTImageJun1_2026_06_54_01PM.png?v=1789583280','rotor'],
  ['R831W','White',40,'ChatGPTImageJun1_2026_06_57_21PM.png?v=1789583279','atelier'],
  ['R831P','Pink',36,'ChatGPT_Image_Jun_1_2026_06_39_51_PM.png?v=1789583283','rose']
].map(([id,color,size,path,detail])=>({
  id,color,defaultSize:size,size:id.startsWith('R831')&&id!=='R831P'?'36 / 40':size,detail,series:id.slice(0,4),price:id.startsWith('E')?360:320,
  secondsHand:id.startsWith('E616')?'Gold':'Silver',
  sizedPhotos:['R831V','R831W'].includes(id),
  original:'https://tekhen.es/cdn/shop/files/'+path+'&width=1000'
}))
export const email='tekhenwatches@gmail.com'
