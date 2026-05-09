import { SearchField } from './../pages/SearchField';
import { GoogleFooter } from './../pages/GoogleFooter';
import { GoogleHeader } from './../pages/GoogleHeader';
import { test as Base } from "@playwright/test";
import { Home } from "../pages/Home";
import { DemoBlazeHome } from '../pages/DemoBlazeHome';
import { Categories } from '../pages/Categories';

type myFixtures = {

    home:Home,
    header:GoogleHeader,
    footer:GoogleFooter,
    search:SearchField,
    DemoHome:DemoBlazeHome,
    laptop:Categories
 
}

export const test = Base.extend<myFixtures>({
    home:async({page},use)=>{
        use(new Home(page))
    },
    header:async({page},use)=>{
        use(new GoogleHeader(page))
    },
    footer:async({page},use)=>{
        use(new GoogleFooter(page))
    },
    search:async({page},use)=>{
        use(new SearchField(page))
    },
    DemoHome:async({page},use)=>{
        use(new DemoBlazeHome(page))
    },
    laptop:async({page},use)=>{
        use(new Categories(page))
    }
})

export {expect}from '@playwright/test'