<template>
  <header class="header">
    <div class="header__container">
      <div class="header__logo">123</div>
      <nav class="header__menu">
        <a href="" class="header__link">коктейли</a>
        <a href="" class="header__link">ингредиенты</a>
        <a href="" class="header__link">избранное</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
header {
  height: 80px;
  backdrop-filter: blur(8px);
  background: rgba(235, 225, 245, 0.85);
  border-bottom: 1px solid #d4c4e0;
  box-shadow: 0 4px 12px rgba(107, 76, 122, 0.08);
}

.header__container {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-between;
}

.header_logo {
}

.header__menu {
  display: flex;
  gap: 40px;
}

.header__link {
  font-weight: 500;
  font-size: 16px;
  color: #5c2d5d;
  text-decoration: none;
  transition: color 0.2s ease;
}
</style>
