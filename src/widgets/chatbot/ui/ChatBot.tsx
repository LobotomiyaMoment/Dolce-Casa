import { useEffect, useState } from 'react'
import { ArrowRight, Bot, MessageCircle, RotateCcw, Send, Trash2, X } from 'lucide-react'
import type { Product } from '../../../entities/product/model/types'

type Chip = string
type Guide = { step:'idle'|'category'|'budget'|'taste'; category?:string; budget?:number }
type Message = { id:number; role:'bot'|'user'; text:string; products?:Product[]; chips?:Chip[] }
const initialMessage:Message = { id:1, role:'bot', text:'Привіт! ✦ Я Dolce Bot. Постав мені питання або напиши «порадь десерт» — я поставлю кілька уточнень і підберу пропозицію саме для тебе.' }

export function ChatBot({products,onAdd,onNavigate,onOpenCart}:{products:Product[];onAdd:(product:Product)=>void;onNavigate:(target:any)=>void;onOpenCart:()=>void}){
 const [open,setOpen]=useState(false); const [input,setInput]=useState(''); const [guide,setGuide]=useState<Guide>({step:'idle'}); const [messages,setMessages]=useState<Message[]>(()=>{try{return JSON.parse(sessionStorage.getItem('dolce-bot-session-v3')||'null')||[initialMessage]}catch{return [initialMessage]}})
 useEffect(()=>sessionStorage.setItem('dolce-bot-session-v3',JSON.stringify(messages)),[messages])
 const suggestions=['Порадь десерт','Щось шоколадне','До 300 ₴','Відкрий кошик']
 const norm=(value:string)=>value.toLocaleLowerCase('uk')
 const categoryFrom=(q:string)=>q.includes('торт')?'Торти':q.includes('печив')?'Печиво':q.includes('чай')?'Чай':q.includes('снек')?'Солодкі снеки':q.includes('десерт')?'Десерти':undefined
 const priceFrom=(q:string)=>{const match=q.match(/(?:до|менше|бюджет)\s*(\d{2,5})/);return match?Number(match[1]):undefined}
 const tasteMatches=(q:string)=>products.filter(p=>{const hay=norm(`${p.name} ${p.description} ${p.ingredients}`);return ['шоколад','ягод','полуниц','малина','фісташ','горіх','карамел','лимон','ваніл','мед','кокос','манго'].some(term=>q.includes(term)&&hay.includes(term))})
 function answer(question:string){
  const q=norm(question); let text=''; let matches:Product[]=[]; let chips:Chip[]=[]; let action:()=>void=()=>{}
  const named=products.filter(product=>q.includes(norm(product.name)))
  const category=categoryFrom(q); const budget=priceFrom(q)
  if(/назад|поверн|поперед/.test(q)&&guide.step==='taste'){setGuide({step:'budget',category:guide.category});return {text:'Повертаємося до вибору бюджету.',chips:['До 200 ₴','До 300 ₴','До 500 ₴','Без обмежень']}}
  if(/назад|поверн|поперед/.test(q)&&guide.step==='budget'){setGuide({step:'category'});return {text:'Повертаємося до вибору категорії.',chips:['Торт','Десерт','Печиво','Чай']}}
  if(/назад|поверн|поперед/.test(q)&&guide.step==='category'){setGuide({step:'idle'});return {text:'Підбір скасовано. Можемо почати спочатку.',chips:['Порадь десерт','Показати каталог']}}
  if(guide.step==='category'&&!category){setGuide({step:'category'});return {text:'Що саме хочеться сьогодні?',chips:['Торт','Десерт','Печиво','Чай']}}
  if(guide.step==='category'&&category){setGuide({step:'budget',category});return {text:`Добре, шукаємо в категорії «${category}». Який бюджет підходить?`,chips:['До 200 ₴','До 300 ₴','До 500 ₴','Без обмежень']}}
  if(guide.step==='budget'){const selectedBudget=budget||(/без обмеж/.test(q)?Infinity:undefined);if(!selectedBudget)return {text:'Обери бюджет кнопкою або напиши, наприклад: «до 300 ₴».',chips:['До 200 ₴','До 300 ₴','До 500 ₴','Без обмежень']};setGuide({step:'taste',category:guide.category,budget:selectedBudget});return {text:'Який смак тобі ближчий?',chips:['Шоколадний','Ягідний','Фісташковий','Карамельний','На твій вибір']}}
  if(guide.step==='taste'){const selectedCategory=guide.category;const allInCategory=products.filter(p=>!selectedCategory||p.category===selectedCategory);const pool=allInCategory.filter(p=>!guide.budget||p.price<=guide.budget);const byTaste=tasteMatches(q).filter(p=>pool.some(x=>x.id===p.id));matches=(byTaste.length?byTaste:pool).slice(0,3);if(!matches.length){matches=allInCategory.sort((a,b)=>a.price-b.price).slice(0,3);setGuide({step:'idle'});return {text:`У межах ${guide.budget} ₴ товарів не знайшлося. Ось найближчі доступні варіанти від ${matches[0]?matches[0].price:0} ₴:`,products:matches,chips:['Додай перший','Почати підбір знову']}}setGuide({step:'idle'});return {text:'Ось найкращі варіанти за твоїми відповідями:',products:matches,chips:['Додай перший','Ще варіанти','Почати підбір знову']}}
  if(/порад|підбер|обрати|вибрати|що взяти/.test(q)&&!category&&!named.length){setGuide({step:'category'});return {text:'Із задоволенням! Яку категорію підбираємо?',chips:['Торт','Десерт','Печиво','Чай']}}
  if(/^(привіт|вітаю|добрий день|доброго ранку|добрий вечір|хай)/.test(q)) text='Привіт! ✦ Я Dolce Bot. Можу підібрати товар за категорією, смаком і бюджетом, додати його в кошик, показати обране або допомогти з оформленням.'
  else if(/відкрий|покажи|перейди/.test(q)&&/каталог/.test(q)){text='Відкриваю каталог.';action=()=>onNavigate('catalog')}
  else if(/відкрий|покажи/.test(q)&&/обран|улюблен/.test(q)){text='Відкриваю обрані товари.';action=()=>onNavigate('favorites')}
  else if(/відкрий|покажи/.test(q)&&/кошик/.test(q)){text='Відкриваю кошик.';action=onOpenCart}
  else if(/профіл|акаунт|аккаунт|особист/.test(q)){text='Відкриваю ваш особистий кабінет.';action=()=>onNavigate('profile')}
  else if(/зареєстр|реєстрац|увійти|вхід|парол/.test(q)) text='Натисніть іконку користувача у верхньому меню. Після входу зберігаються обране та історія замовлень.'
  else if(/достав|кур.?єр|самовивіз/.test(q)) text='Доставка доступна по Києву від 250 ₴. Також можна забрати замовлення самовивозом із магазину.'
  else if(/оплат|картк|готівк/.test(q)) text='Оплату можна узгодити під час оформлення. Онлайн-оплата наразі не підключена.'
  else if(/повернен|обмін/.test(q)) text='Якщо виникла проблема із замовленням, зверніться до підтримки через контакти — ми допоможемо вирішити ситуацію.'
  else if(/оформ|замовлен/.test(q)){text='Додайте товари в кошик і натисніть «Оформити замовлення». Для збереження замовлення потрібен акаунт.';action=onOpenCart}
  else if(/додай|додати|поклади/.test(q)){matches=named.length?named:products.filter(p=>category&&p.category===category).slice(0,1);if(matches.length){matches.forEach(onAdd);text=`Додав у кошик: ${matches.map(p=>p.name).join(', ')}.`}else text='Назвіть товар або категорію, наприклад: «додай Медовий торт».'}
  else if(/без горіх|горіхів/.test(q)){matches=products.filter(p=>!p.allergens.toLocaleLowerCase().includes('горіх')).slice(0,3);text='Ось варіанти без зазначених горіхів у складі:'}
  else if(category){const categoryProducts=products.filter(p=>p.category===category);matches=categoryProducts.filter(p=>!budget||p.price<=budget).slice(0,3);if(budget&& !matches.length){matches=categoryProducts.sort((a,b)=>a.price-b.price).slice(0,3);text=`До ${budget} ₴ у категорії «${category}» товарів немає. Найближчі варіанти починаються від ${matches[0]?.price||0} ₴:`}else{text=`Ось пропозиції з категорії «${category}»${budget?` до ${budget} ₴`:''}:`}}
  else if(budget){matches=products.filter(p=>p.price<=budget).slice(0,3);if(!matches.length){matches=products.slice().sort((a,b)=>a.price-b.price).slice(0,3);text=`До ${budget} ₴ товарів немає. Найдоступніша пропозиція — від ${matches[0]?.price||0} ₴:`}else{text=`Ось товари до ${budget} ₴:`}}
  else if(tasteMatches(q).length){matches=tasteMatches(q).slice(0,3);text='Знайшов товари з відповідним смаком:'}
  else text='Я можу допомогти з каталогом, категоріями, смаками, бюджетом, цінами, кошиком, обраним, профілем, доставкою, оплатою та оформленням замовлення.'
  return {text,products:matches,chips,action}
 }
 function goBack(){send('назад')}
 function resetChat(){sessionStorage.removeItem('dolce-bot-session-v3');setGuide({step:'idle'});setInput('');setMessages([{...initialMessage,id:Date.now()}])}
 function send(raw=input){const question=raw.trim();if(!question)return;const result=answer(question);setMessages(prev=>[...prev,{id:Date.now(),role:'user',text:question},{id:Date.now()+1,role:'bot',text:result.text,products:result.products,chips:result.chips}]);setInput('');result.action?.()}
 return <div className="chatbot"><button className={'chat-launcher '+(open?'hidden':'')} onClick={()=>setOpen(true)} aria-label="Відкрити Dolce Bot"><MessageCircle size={20}/><span>DOLCE BOT</span><i/></button>{open&&<section className="chat-window" aria-label="Чат Dolce Bot"><header className="chat-head"><div className="chat-avatar"><Bot size={22}/></div><div><strong>Dolce Bot</strong><small>Поради та допомога · Dolce Casa</small></div><button className="chat-back" onClick={goBack} disabled={guide.step==='idle'} aria-label="Повернутися до попереднього кроку"><RotateCcw size={16}/></button><button className="chat-reset" onClick={resetChat} aria-label="Скинути чат"><Trash2 size={16}/></button><button onClick={()=>setOpen(false)} aria-label="Закрити чат"><X/></button></header><div className="chat-messages">{messages.map(message=><div className={'chat-message '+message.role} key={message.id}><p>{message.text}</p>{message.products?.length?<div className="chat-products">{message.products.map(product=><div className="chat-product-card" key={product.id}><button className="chat-product-link" onClick={()=>onNavigate({page:'product',product})}><img src={product.image} alt=""/><span>{product.name}<small>{new Intl.NumberFormat('uk-UA').format(product.price)} ₴</small></span><ArrowRight size={14}/></button><button className="chat-add-button" onClick={()=>onAdd(product)}>До кошика +</button></div>)}</div>:null}{message.role==='bot'&&message.chips?.length?<div className="chat-inline-chips">{message.chips.map(chip=><button key={chip} onClick={()=>send(chip)}>{chip}</button>)}</div>:null}</div>)}</div><div className="chat-suggestions">{suggestions.map(item=><button key={item} onClick={()=>send(item)}>{item}</button>)}</div><form className="chat-input" onSubmit={e=>{e.preventDefault();send()}}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Напиши щось Dolce Bot..." aria-label="Повідомлення"/><button type="submit" aria-label="Надіслати"><Send size={18}/></button></form></section>}</div>
}








