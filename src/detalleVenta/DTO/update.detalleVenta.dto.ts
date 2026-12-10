import { PartialType } from "@nestjs/swagger";
import { CreateDetalleVentaDto } from "./create.detalleVenta.dto.js";

export class UpdateDetalleVentaDto extends PartialType(CreateDetalleVentaDto){}