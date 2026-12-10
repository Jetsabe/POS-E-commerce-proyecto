import { PartialType } from "@nestjs/swagger";
import { CreateClienteWebDto } from "./create.clienteWeb.dto.js";


export class UpdateClienteWebDto extends PartialType(CreateClienteWebDto){}