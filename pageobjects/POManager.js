    const LoginPage = require('./LoginPage');
    const Dashboardpage = require('./Dashboardpage');
    
    class POManager {
        constructor(page) {
            this.page = page;
            this.loginPage = new LoginPage(page);
            this.dashboardPage = new Dashboardpage(page);
            
        }

        getLoginPage() {
            return this.loginPage;
        }

        getDashboardPage() {
            return this.dashboardPage;
            
        }
    }

    module.exports = POManager;