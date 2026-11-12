import { NgModule } from "@angular/core";
import { RouterModule, Route } from "@angular/router";
import { ColorComponent } from "./components/color/color.component";
import { FrontComponent } from "./templates/front/front.component";
import { AdminComponent } from "./templates/admin/admin.component";
import { LoginComponent } from "./auth/login/login.component";
import { NF404Component } from "./components/nf404/nf404.component";
import { AuthGuard } from "./auth/guards/auth.guard";
import { AddCvComponent } from "./cv/add-cv/add-cv.component";
import { CvComponent } from "./cv/cv/cv.component";
import { DetailsCvComponent } from "./cv/details-cv/details-cv.component";
import { RhComponent } from "./optimizationPattern/rh/rh.component";
import { RainbowComponent } from "./components/rainbow/rainbow.component";
import { SelectivePreloadingStrategy } from "./core/selective-preloading.strategy";

const routes: Route[] = [
  { path: "login", component: LoginComponent },
  { path: "rh", component: RhComponent },
  { path: "rainbow", component: RainbowComponent },
  {
    path: "cv",
    component: CvComponent,
  },
  {
    // Route plus spécifique que cv/:id : doit être déclarée avant elle.
    // Pages consultées juste après /cv => préchargées en arrière plan.
    path: "cv/master",
    loadComponent: () =>
      import("./cv/master-details-cv/master-details-cv.component").then(
        (m) => m.MasterDetailsCvComponent
      ),
    data: { preload: true },
    children: [{ path: ":id", component: DetailsCvComponent }],
  },
  { path: "cv/add", component: AddCvComponent, canActivate: [AuthGuard] },
  { path: "cv/:id", component: DetailsCvComponent },
  {
    path: "",
    component: FrontComponent,
    children: [
      {
        path: "todo",
        loadComponent: () =>
          import("./todo/todo/todo.component").then((m) => m.TodoComponent),
        data: { preload: true },
      },
      {
        path: "word",
        loadComponent: () =>
          import("./directives/mini-word/mini-word.component").then(
            (m) => m.MiniWordComponent
          ),
      },
    ],
  },
  {
    path: "admin",
    component: AdminComponent,
    children: [{ path: "color", component: ColorComponent }],
  },
  {
    path: "products",
    loadComponent: () =>
      import("./products/products.component").then((m) => m.ProductsComponent),
    data: { preload: true },
  },
  { path: "**", component: NF404Component },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
      preloadingStrategy: SelectivePreloadingStrategy,
    })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
