import { pool } from '../config/db.js'

const photos:Record<string,string[]> = {
  'Торти':['https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85'],
  'Десерти':['https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1575377427642-087cf684f04d?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85'],
  'Печиво':['https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1557979619-445218f7c7fd?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85&sig=7','https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85&sig=8'],
  'Солодкі снеки':['https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85&sig=4','https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=85&sig=5','https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85&sig=6','https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85&sig=7'],
  'Чай':['https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85&sig=5','https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=85&sig=6','https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=900&q=85&sig=7','https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85&sig=8'],
}
const names:Record<string,string[]> = {
  'Торти':['Медовий торт','Полуничний чизкейк','Міні-торт із ягодами','Шоколадний оксамит','Київський горіховий','Ванільний з малиною','Карамельний медовик','Чорний ліс'],
  'Десерти':['Шоколадний трюфель','Фісташковий рулет','Карамельний еклер','Брауні з солоною карамеллю','Тарт лимонний','Панна-котта з ваніллю','Манговий мус','Тірамісу класичний'],
  'Печиво':['Печиво з горіхами','Пісочне асорті','Шоколадний кукіс','Вівсяне з родзинками','Печиво «Сабле»','Кокосове печиво','Лимонне пісочне','Шоколадне з фундуком'],
  'Солодкі снеки':['Мигдальний круасан','Гранола з шоколадом','Фруктова пастила','Шоколадна гранола','Карамельний попкорн','Мигдаль у шоколаді','Ягідні чипси','Кокосові кульки'],
  'Чай':['Чай Earl Grey','Трав’яний чай «Тепло»','Чорний чай «Ассам»','Зелений чай з жасмином','Чай «Ягідний сад»','Матча латте мікс','Чай з чебрецем','Ройбуш «Ваніль»'],
}
const prices:Record<string,number> = {'Торти':480,'Десерти':115,'Печиво':175,'Солодкі снеки':125,'Чай':150}
const productPhotos:Record<string,string> = {
  'Чорний чай «Ассам»':'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=900&q=90',
  'Чай «Ягідний сад»':'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=90',
}

async function seed() {
  await pool.query('DELETE FROM products')
  for (const [category, items] of Object.entries(names)) {
    for (const [index, name] of items.entries()) {
      const weight = category === 'Торти' ? `${index % 3 === 0 ? 1 : 0.5 + (index % 3) * 0.3} кг` : category === 'Чай' ? `${40 + index * 5} г` : `${80 + index * 20} г`
      await pool.query('INSERT INTO products (name, category, weight, price, badge, image, description, ingredients, allergens) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', [name, category, weight, prices[category] + index * 18, index === 0 ? 'Хіт' : index === 1 ? 'Новинка' : null, productPhotos[name] || photos[category][index % photos[category].length], `Авторський ${category.toLowerCase()} Dolce Casa для особливих моментів.`, 'Добірні натуральні інгредієнти, вершкове масло та справжній шоколад.', 'Може містити глютен, горіхи, яйця та молочні продукти.'])
    }
  }
  console.log('БД заповнена: 40 товарів')
  await pool.end()
}
seed().catch(error => { console.error(error); process.exit(1) })
