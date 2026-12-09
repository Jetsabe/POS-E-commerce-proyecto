import { PartialType } from "@nestjs/swagger";
import { CreateCatalogoDto } from "./create.catalogo.dto.js";

export class updateCatalogoDto extends PartialType(CreateCatalogoDto){}