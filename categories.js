/*FETCHING CATEGORIES*/
fetch('http://46.224.8.135:8080/3472efc4-5efa-4b8b-ae3b-8004cfd965bf/branch/b473331f-3a3c-486c-9ea8-2bd4dc3a2eaf/category')
.then(response => response.json())
.then(data => {
  const categoriesContainer = document.createElement('div');
  categoriesContainer.className = 'categories';

  data.forEach(category => {
    const categoryItem = document.createElement('div');
    categoryItem.className = 'category-item';
    categoryItem.textContent = category.name;
    categoriesContainer.appendChild(categoryItem);
  });

  document.body.appendChild(categoriesContainer);
})
.catch(error => {
  console.error('Error fetching categories:', error);
});
