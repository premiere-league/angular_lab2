import { HttpClient, HttpParams, httpResource } from "@angular/common/http";
import { Service, computed, inject, signal } from "@angular/core";
import { Observable } from "rxjs";
import { API } from "../../../config/api.config";
import { Cv } from "../model/cv";

@Service()
export class CvService {
  private http = inject(HttpClient);

  readonly cvsResource = httpResource<Cv[]>(
    () => API.cv
  );
  #fakeCvs: Cv[] = [
    new Cv(1, "aymen", "sellaouti", "teacher", "as.jpg", "1234", 40),
    new Cv(2, "skander", "sellaouti", "enfant", "       ", "1234", 4),
  ];
  readonly cvs = computed(() => {
    if (this.cvsResource.hasValue()) {
      return this.cvsResource.value();
    }
    if (this.cvsResource.status() === 'error') {
      return this.#fakeCvs;
    }
    return [];
  });

  readonly #selectedCv = signal<Cv | null>(null);
  readonly selectedCv = this.#selectedCv.asReadonly();

  selectCv(cv: Cv) {
    this.#selectedCv.set(cv);
  }

  deleteCvById(id: number): Observable<any> {
    return this.http.delete<any>(API.cv + id);
  }

  addCv(cv: Cv): Observable<Cv> {
    return this.http.post<any>(API.cv, cv);
  }

  getCvById(id: number): Observable<Cv> {
    return this.http.get<Cv>(API.cv + id);
  }

  findCvById(id: number): Cv | null {
    return this.cvs().find((cv) => cv.id == id) ?? null;
  }

  deleteCv(cv: Cv): boolean {
    const index = this.cvs().indexOf(cv);
    if (index > -1) {
      this.cvs().splice(index, 1);
      return true;
    }
    return false;
  }

  selectByName(name: string): Observable<Cv[]> {
    const search = `{"where":{"name":{"like":"%${name}%"}}}`;
    const params = new HttpParams().set("filter", search);
    return this.http.get<Cv[]>(API.cv, { params });
  }

  selectByProperty(property: string, value: string) {
    const search = `{"where":{"${property}":"${value}"}}`;
    const params = new HttpParams().set("filter", search);
    return this.http.get<Cv[]>(API.cv, { params });
  }
}
