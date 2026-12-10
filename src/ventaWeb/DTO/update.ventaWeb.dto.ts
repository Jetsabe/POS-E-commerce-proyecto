import { PartialType } from "@nestjs/swagger";
import { CreateClienteWebDto } from "../../clienteWeb/DTO/create.clienteWeb.dto.js";


export class UpdateClienteWebDto extends PartialType(CreateClienteWebDto){}