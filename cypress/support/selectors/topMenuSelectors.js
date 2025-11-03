const _linkSelector  = (href) => `.shop-menu a[href="${href}"]`;

const selectorTopMenu = {
  login: () => _linkSelector ('/login'),
  signup: () => _linkSelector('/login'),
  logout: () => _linkSelector('/logout'),
  deleteAccount: () => _linkSelector('/delete_account'),
  contactUs: () => _linkSelector('/contact_us'),
  products: () => _linkSelector('/products'),
  
  LABELS: {
    SIGNUP_H2: 'New User Signup!',
    LOGIN_H2: 'Login to your account',
    LOGOUT_TEXT: 'Logout',
    DELETE_ACCOUNT_TEXT: 'Delete Account',
    CONTACT_US_H2: 'Get In Touch',
    PRODUCTS_H2: 'All Products',

  },
};



module.exports = { selectorTopMenu };