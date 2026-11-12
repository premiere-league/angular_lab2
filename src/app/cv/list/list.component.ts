import { Component, Input } from "@angular/core";
import { NgClass } from "@angular/common";
import { ItemComponent } from "../item/item.component";
import { Cv } from "../model/cv";

@Component({
  standalone: true,
  imports: [NgClass, ItemComponent],
  selector: "app-list",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.css"],
})
export class ListComponent {
  @Input() cvs: Cv[] | null = [];
}
