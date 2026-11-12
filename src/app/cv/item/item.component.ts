import { Component, Input } from "@angular/core";
import { NgStyle } from "@angular/common";
import { Cv } from "../model/cv";
import { CvService } from "../services/cv.service";
import { DefaultImagePipe } from "../pipes/default-image.pipe";

@Component({
  selector: "app-item",
  standalone: true,
  imports: [NgStyle, DefaultImagePipe],
  templateUrl: "./item.component.html",
  styleUrls: ["./item.component.css"],
})
export class ItemComponent {
  @Input({ required: true }) cv!: Cv;
  @Input() size = 50;
  constructor(private cvService: CvService) {}

  onSelectCv() {
    this.cvService.selectCv(this.cv);
  }
}
