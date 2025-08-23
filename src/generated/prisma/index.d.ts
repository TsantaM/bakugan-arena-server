
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model Account
 * 
 */
export type Account = $Result.DefaultSelection<Prisma.$AccountPayload>
/**
 * Model Verification
 * 
 */
export type Verification = $Result.DefaultSelection<Prisma.$VerificationPayload>
/**
 * Model Bakugan
 * 
 */
export type Bakugan = $Result.DefaultSelection<Prisma.$BakuganPayload>
/**
 * Model AbilityCard
 * 
 */
export type AbilityCard = $Result.DefaultSelection<Prisma.$AbilityCardPayload>
/**
 * Model ExclusivesAbilityCards
 * 
 */
export type ExclusivesAbilityCards = $Result.DefaultSelection<Prisma.$ExclusivesAbilityCardsPayload>
/**
 * Model GateCards
 * 
 */
export type GateCards = $Result.DefaultSelection<Prisma.$GateCardsPayload>
/**
 * Model Deck
 * 
 */
export type Deck = $Result.DefaultSelection<Prisma.$DeckPayload>
/**
 * Model AbilityCardDeck
 * 
 */
export type AbilityCardDeck = $Result.DefaultSelection<Prisma.$AbilityCardDeckPayload>
/**
 * Model ExclusiveAbilityCardDeck
 * 
 */
export type ExclusiveAbilityCardDeck = $Result.DefaultSelection<Prisma.$ExclusiveAbilityCardDeckPayload>
/**
 * Model GateCardDeck
 * 
 */
export type GateCardDeck = $Result.DefaultSelection<Prisma.$GateCardDeckPayload>
/**
 * Model Room
 * 
 */
export type Room = $Result.DefaultSelection<Prisma.$RoomPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Roles: {
  JOUEUR: 'JOUEUR',
  ADMIN: 'ADMIN',
  GAMEDESIGNER: 'GAMEDESIGNER'
};

export type Roles = (typeof Roles)[keyof typeof Roles]


export const Attribut: {
  Pyrus: 'Pyrus',
  Ventus: 'Ventus',
  Aquos: 'Aquos',
  Subterra: 'Subterra',
  Haos: 'Haos',
  Darkus: 'Darkus'
};

export type Attribut = (typeof Attribut)[keyof typeof Attribut]

}

export type Roles = $Enums.Roles

export const Roles: typeof $Enums.Roles

export type Attribut = $Enums.Attribut

export const Attribut: typeof $Enums.Attribut

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.account`: Exposes CRUD operations for the **Account** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Accounts
    * const accounts = await prisma.account.findMany()
    * ```
    */
  get account(): Prisma.AccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.verification`: Exposes CRUD operations for the **Verification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Verifications
    * const verifications = await prisma.verification.findMany()
    * ```
    */
  get verification(): Prisma.VerificationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bakugan`: Exposes CRUD operations for the **Bakugan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Bakugans
    * const bakugans = await prisma.bakugan.findMany()
    * ```
    */
  get bakugan(): Prisma.BakuganDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.abilityCard`: Exposes CRUD operations for the **AbilityCard** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AbilityCards
    * const abilityCards = await prisma.abilityCard.findMany()
    * ```
    */
  get abilityCard(): Prisma.AbilityCardDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.exclusivesAbilityCards`: Exposes CRUD operations for the **ExclusivesAbilityCards** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExclusivesAbilityCards
    * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.findMany()
    * ```
    */
  get exclusivesAbilityCards(): Prisma.ExclusivesAbilityCardsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gateCards`: Exposes CRUD operations for the **GateCards** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GateCards
    * const gateCards = await prisma.gateCards.findMany()
    * ```
    */
  get gateCards(): Prisma.GateCardsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.deck`: Exposes CRUD operations for the **Deck** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Decks
    * const decks = await prisma.deck.findMany()
    * ```
    */
  get deck(): Prisma.DeckDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.abilityCardDeck`: Exposes CRUD operations for the **AbilityCardDeck** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AbilityCardDecks
    * const abilityCardDecks = await prisma.abilityCardDeck.findMany()
    * ```
    */
  get abilityCardDeck(): Prisma.AbilityCardDeckDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.exclusiveAbilityCardDeck`: Exposes CRUD operations for the **ExclusiveAbilityCardDeck** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExclusiveAbilityCardDecks
    * const exclusiveAbilityCardDecks = await prisma.exclusiveAbilityCardDeck.findMany()
    * ```
    */
  get exclusiveAbilityCardDeck(): Prisma.ExclusiveAbilityCardDeckDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gateCardDeck`: Exposes CRUD operations for the **GateCardDeck** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GateCardDecks
    * const gateCardDecks = await prisma.gateCardDeck.findMany()
    * ```
    */
  get gateCardDeck(): Prisma.GateCardDeckDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.room`: Exposes CRUD operations for the **Room** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rooms
    * const rooms = await prisma.room.findMany()
    * ```
    */
  get room(): Prisma.RoomDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.14.0
   * Query Engine version: 717184b7b35ea05dfa71a3236b7af656013e1e49
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Session: 'Session',
    Account: 'Account',
    Verification: 'Verification',
    Bakugan: 'Bakugan',
    AbilityCard: 'AbilityCard',
    ExclusivesAbilityCards: 'ExclusivesAbilityCards',
    GateCards: 'GateCards',
    Deck: 'Deck',
    AbilityCardDeck: 'AbilityCardDeck',
    ExclusiveAbilityCardDeck: 'ExclusiveAbilityCardDeck',
    GateCardDeck: 'GateCardDeck',
    Room: 'Room'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "session" | "account" | "verification" | "bakugan" | "abilityCard" | "exclusivesAbilityCards" | "gateCards" | "deck" | "abilityCardDeck" | "exclusiveAbilityCardDeck" | "gateCardDeck" | "room"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      Account: {
        payload: Prisma.$AccountPayload<ExtArgs>
        fields: Prisma.AccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findFirst: {
            args: Prisma.AccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findMany: {
            args: Prisma.AccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          create: {
            args: Prisma.AccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          createMany: {
            args: Prisma.AccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          delete: {
            args: Prisma.AccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          update: {
            args: Prisma.AccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          deleteMany: {
            args: Prisma.AccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          upsert: {
            args: Prisma.AccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          aggregate: {
            args: Prisma.AccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccount>
          }
          groupBy: {
            args: Prisma.AccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccountCountArgs<ExtArgs>
            result: $Utils.Optional<AccountCountAggregateOutputType> | number
          }
        }
      }
      Verification: {
        payload: Prisma.$VerificationPayload<ExtArgs>
        fields: Prisma.VerificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VerificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VerificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>
          }
          findFirst: {
            args: Prisma.VerificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VerificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>
          }
          findMany: {
            args: Prisma.VerificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>[]
          }
          create: {
            args: Prisma.VerificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>
          }
          createMany: {
            args: Prisma.VerificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VerificationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>[]
          }
          delete: {
            args: Prisma.VerificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>
          }
          update: {
            args: Prisma.VerificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>
          }
          deleteMany: {
            args: Prisma.VerificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VerificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VerificationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>[]
          }
          upsert: {
            args: Prisma.VerificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationPayload>
          }
          aggregate: {
            args: Prisma.VerificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVerification>
          }
          groupBy: {
            args: Prisma.VerificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<VerificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.VerificationCountArgs<ExtArgs>
            result: $Utils.Optional<VerificationCountAggregateOutputType> | number
          }
        }
      }
      Bakugan: {
        payload: Prisma.$BakuganPayload<ExtArgs>
        fields: Prisma.BakuganFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BakuganFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BakuganFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>
          }
          findFirst: {
            args: Prisma.BakuganFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BakuganFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>
          }
          findMany: {
            args: Prisma.BakuganFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>[]
          }
          create: {
            args: Prisma.BakuganCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>
          }
          createMany: {
            args: Prisma.BakuganCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BakuganCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>[]
          }
          delete: {
            args: Prisma.BakuganDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>
          }
          update: {
            args: Prisma.BakuganUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>
          }
          deleteMany: {
            args: Prisma.BakuganDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BakuganUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BakuganUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>[]
          }
          upsert: {
            args: Prisma.BakuganUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BakuganPayload>
          }
          aggregate: {
            args: Prisma.BakuganAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBakugan>
          }
          groupBy: {
            args: Prisma.BakuganGroupByArgs<ExtArgs>
            result: $Utils.Optional<BakuganGroupByOutputType>[]
          }
          count: {
            args: Prisma.BakuganCountArgs<ExtArgs>
            result: $Utils.Optional<BakuganCountAggregateOutputType> | number
          }
        }
      }
      AbilityCard: {
        payload: Prisma.$AbilityCardPayload<ExtArgs>
        fields: Prisma.AbilityCardFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AbilityCardFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AbilityCardFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>
          }
          findFirst: {
            args: Prisma.AbilityCardFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AbilityCardFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>
          }
          findMany: {
            args: Prisma.AbilityCardFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>[]
          }
          create: {
            args: Prisma.AbilityCardCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>
          }
          createMany: {
            args: Prisma.AbilityCardCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AbilityCardCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>[]
          }
          delete: {
            args: Prisma.AbilityCardDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>
          }
          update: {
            args: Prisma.AbilityCardUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>
          }
          deleteMany: {
            args: Prisma.AbilityCardDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AbilityCardUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AbilityCardUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>[]
          }
          upsert: {
            args: Prisma.AbilityCardUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardPayload>
          }
          aggregate: {
            args: Prisma.AbilityCardAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAbilityCard>
          }
          groupBy: {
            args: Prisma.AbilityCardGroupByArgs<ExtArgs>
            result: $Utils.Optional<AbilityCardGroupByOutputType>[]
          }
          count: {
            args: Prisma.AbilityCardCountArgs<ExtArgs>
            result: $Utils.Optional<AbilityCardCountAggregateOutputType> | number
          }
        }
      }
      ExclusivesAbilityCards: {
        payload: Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>
        fields: Prisma.ExclusivesAbilityCardsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExclusivesAbilityCardsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExclusivesAbilityCardsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>
          }
          findFirst: {
            args: Prisma.ExclusivesAbilityCardsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExclusivesAbilityCardsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>
          }
          findMany: {
            args: Prisma.ExclusivesAbilityCardsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>[]
          }
          create: {
            args: Prisma.ExclusivesAbilityCardsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>
          }
          createMany: {
            args: Prisma.ExclusivesAbilityCardsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExclusivesAbilityCardsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>[]
          }
          delete: {
            args: Prisma.ExclusivesAbilityCardsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>
          }
          update: {
            args: Prisma.ExclusivesAbilityCardsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>
          }
          deleteMany: {
            args: Prisma.ExclusivesAbilityCardsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExclusivesAbilityCardsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExclusivesAbilityCardsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>[]
          }
          upsert: {
            args: Prisma.ExclusivesAbilityCardsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusivesAbilityCardsPayload>
          }
          aggregate: {
            args: Prisma.ExclusivesAbilityCardsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExclusivesAbilityCards>
          }
          groupBy: {
            args: Prisma.ExclusivesAbilityCardsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExclusivesAbilityCardsGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExclusivesAbilityCardsCountArgs<ExtArgs>
            result: $Utils.Optional<ExclusivesAbilityCardsCountAggregateOutputType> | number
          }
        }
      }
      GateCards: {
        payload: Prisma.$GateCardsPayload<ExtArgs>
        fields: Prisma.GateCardsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GateCardsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GateCardsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>
          }
          findFirst: {
            args: Prisma.GateCardsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GateCardsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>
          }
          findMany: {
            args: Prisma.GateCardsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>[]
          }
          create: {
            args: Prisma.GateCardsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>
          }
          createMany: {
            args: Prisma.GateCardsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GateCardsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>[]
          }
          delete: {
            args: Prisma.GateCardsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>
          }
          update: {
            args: Prisma.GateCardsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>
          }
          deleteMany: {
            args: Prisma.GateCardsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GateCardsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GateCardsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>[]
          }
          upsert: {
            args: Prisma.GateCardsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardsPayload>
          }
          aggregate: {
            args: Prisma.GateCardsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGateCards>
          }
          groupBy: {
            args: Prisma.GateCardsGroupByArgs<ExtArgs>
            result: $Utils.Optional<GateCardsGroupByOutputType>[]
          }
          count: {
            args: Prisma.GateCardsCountArgs<ExtArgs>
            result: $Utils.Optional<GateCardsCountAggregateOutputType> | number
          }
        }
      }
      Deck: {
        payload: Prisma.$DeckPayload<ExtArgs>
        fields: Prisma.DeckFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DeckFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DeckFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>
          }
          findFirst: {
            args: Prisma.DeckFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DeckFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>
          }
          findMany: {
            args: Prisma.DeckFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>[]
          }
          create: {
            args: Prisma.DeckCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>
          }
          createMany: {
            args: Prisma.DeckCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DeckCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>[]
          }
          delete: {
            args: Prisma.DeckDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>
          }
          update: {
            args: Prisma.DeckUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>
          }
          deleteMany: {
            args: Prisma.DeckDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DeckUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DeckUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>[]
          }
          upsert: {
            args: Prisma.DeckUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DeckPayload>
          }
          aggregate: {
            args: Prisma.DeckAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDeck>
          }
          groupBy: {
            args: Prisma.DeckGroupByArgs<ExtArgs>
            result: $Utils.Optional<DeckGroupByOutputType>[]
          }
          count: {
            args: Prisma.DeckCountArgs<ExtArgs>
            result: $Utils.Optional<DeckCountAggregateOutputType> | number
          }
        }
      }
      AbilityCardDeck: {
        payload: Prisma.$AbilityCardDeckPayload<ExtArgs>
        fields: Prisma.AbilityCardDeckFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AbilityCardDeckFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AbilityCardDeckFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>
          }
          findFirst: {
            args: Prisma.AbilityCardDeckFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AbilityCardDeckFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>
          }
          findMany: {
            args: Prisma.AbilityCardDeckFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>[]
          }
          create: {
            args: Prisma.AbilityCardDeckCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>
          }
          createMany: {
            args: Prisma.AbilityCardDeckCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AbilityCardDeckCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>[]
          }
          delete: {
            args: Prisma.AbilityCardDeckDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>
          }
          update: {
            args: Prisma.AbilityCardDeckUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>
          }
          deleteMany: {
            args: Prisma.AbilityCardDeckDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AbilityCardDeckUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AbilityCardDeckUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>[]
          }
          upsert: {
            args: Prisma.AbilityCardDeckUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbilityCardDeckPayload>
          }
          aggregate: {
            args: Prisma.AbilityCardDeckAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAbilityCardDeck>
          }
          groupBy: {
            args: Prisma.AbilityCardDeckGroupByArgs<ExtArgs>
            result: $Utils.Optional<AbilityCardDeckGroupByOutputType>[]
          }
          count: {
            args: Prisma.AbilityCardDeckCountArgs<ExtArgs>
            result: $Utils.Optional<AbilityCardDeckCountAggregateOutputType> | number
          }
        }
      }
      ExclusiveAbilityCardDeck: {
        payload: Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>
        fields: Prisma.ExclusiveAbilityCardDeckFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExclusiveAbilityCardDeckFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExclusiveAbilityCardDeckFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>
          }
          findFirst: {
            args: Prisma.ExclusiveAbilityCardDeckFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExclusiveAbilityCardDeckFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>
          }
          findMany: {
            args: Prisma.ExclusiveAbilityCardDeckFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>[]
          }
          create: {
            args: Prisma.ExclusiveAbilityCardDeckCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>
          }
          createMany: {
            args: Prisma.ExclusiveAbilityCardDeckCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExclusiveAbilityCardDeckCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>[]
          }
          delete: {
            args: Prisma.ExclusiveAbilityCardDeckDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>
          }
          update: {
            args: Prisma.ExclusiveAbilityCardDeckUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>
          }
          deleteMany: {
            args: Prisma.ExclusiveAbilityCardDeckDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExclusiveAbilityCardDeckUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExclusiveAbilityCardDeckUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>[]
          }
          upsert: {
            args: Prisma.ExclusiveAbilityCardDeckUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExclusiveAbilityCardDeckPayload>
          }
          aggregate: {
            args: Prisma.ExclusiveAbilityCardDeckAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExclusiveAbilityCardDeck>
          }
          groupBy: {
            args: Prisma.ExclusiveAbilityCardDeckGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExclusiveAbilityCardDeckGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExclusiveAbilityCardDeckCountArgs<ExtArgs>
            result: $Utils.Optional<ExclusiveAbilityCardDeckCountAggregateOutputType> | number
          }
        }
      }
      GateCardDeck: {
        payload: Prisma.$GateCardDeckPayload<ExtArgs>
        fields: Prisma.GateCardDeckFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GateCardDeckFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GateCardDeckFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>
          }
          findFirst: {
            args: Prisma.GateCardDeckFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GateCardDeckFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>
          }
          findMany: {
            args: Prisma.GateCardDeckFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>[]
          }
          create: {
            args: Prisma.GateCardDeckCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>
          }
          createMany: {
            args: Prisma.GateCardDeckCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GateCardDeckCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>[]
          }
          delete: {
            args: Prisma.GateCardDeckDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>
          }
          update: {
            args: Prisma.GateCardDeckUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>
          }
          deleteMany: {
            args: Prisma.GateCardDeckDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GateCardDeckUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GateCardDeckUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>[]
          }
          upsert: {
            args: Prisma.GateCardDeckUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GateCardDeckPayload>
          }
          aggregate: {
            args: Prisma.GateCardDeckAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGateCardDeck>
          }
          groupBy: {
            args: Prisma.GateCardDeckGroupByArgs<ExtArgs>
            result: $Utils.Optional<GateCardDeckGroupByOutputType>[]
          }
          count: {
            args: Prisma.GateCardDeckCountArgs<ExtArgs>
            result: $Utils.Optional<GateCardDeckCountAggregateOutputType> | number
          }
        }
      }
      Room: {
        payload: Prisma.$RoomPayload<ExtArgs>
        fields: Prisma.RoomFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoomFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoomFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          findFirst: {
            args: Prisma.RoomFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoomFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          findMany: {
            args: Prisma.RoomFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>[]
          }
          create: {
            args: Prisma.RoomCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          createMany: {
            args: Prisma.RoomCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoomCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>[]
          }
          delete: {
            args: Prisma.RoomDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          update: {
            args: Prisma.RoomUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          deleteMany: {
            args: Prisma.RoomDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoomUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoomUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>[]
          }
          upsert: {
            args: Prisma.RoomUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          aggregate: {
            args: Prisma.RoomAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoom>
          }
          groupBy: {
            args: Prisma.RoomGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoomGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoomCountArgs<ExtArgs>
            result: $Utils.Optional<RoomCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    session?: SessionOmit
    account?: AccountOmit
    verification?: VerificationOmit
    bakugan?: BakuganOmit
    abilityCard?: AbilityCardOmit
    exclusivesAbilityCards?: ExclusivesAbilityCardsOmit
    gateCards?: GateCardsOmit
    deck?: DeckOmit
    abilityCardDeck?: AbilityCardDeckOmit
    exclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckOmit
    gateCardDeck?: GateCardDeckOmit
    room?: RoomOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    sessions: number
    accounts: number
    Deck: number
    Rooms: number
    victories: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    accounts?: boolean | UserCountOutputTypeCountAccountsArgs
    Deck?: boolean | UserCountOutputTypeCountDeckArgs
    Rooms?: boolean | UserCountOutputTypeCountRoomsArgs
    victories?: boolean | UserCountOutputTypeCountVictoriesArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DeckWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRoomsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountVictoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomWhereInput
  }


  /**
   * Count Type BakuganCountOutputType
   */

  export type BakuganCountOutputType = {
    ExclusivesAbilityCards: number
    Deck: number
  }

  export type BakuganCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ExclusivesAbilityCards?: boolean | BakuganCountOutputTypeCountExclusivesAbilityCardsArgs
    Deck?: boolean | BakuganCountOutputTypeCountDeckArgs
  }

  // Custom InputTypes
  /**
   * BakuganCountOutputType without action
   */
  export type BakuganCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BakuganCountOutputType
     */
    select?: BakuganCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BakuganCountOutputType without action
   */
  export type BakuganCountOutputTypeCountExclusivesAbilityCardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExclusivesAbilityCardsWhereInput
  }

  /**
   * BakuganCountOutputType without action
   */
  export type BakuganCountOutputTypeCountDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DeckWhereInput
  }


  /**
   * Count Type AbilityCardCountOutputType
   */

  export type AbilityCardCountOutputType = {
    AbilityCardDeck: number
  }

  export type AbilityCardCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    AbilityCardDeck?: boolean | AbilityCardCountOutputTypeCountAbilityCardDeckArgs
  }

  // Custom InputTypes
  /**
   * AbilityCardCountOutputType without action
   */
  export type AbilityCardCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardCountOutputType
     */
    select?: AbilityCardCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AbilityCardCountOutputType without action
   */
  export type AbilityCardCountOutputTypeCountAbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AbilityCardDeckWhereInput
  }


  /**
   * Count Type ExclusivesAbilityCardsCountOutputType
   */

  export type ExclusivesAbilityCardsCountOutputType = {
    bakugan: number
    ExclusiveAbilityCardDeck: number
  }

  export type ExclusivesAbilityCardsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bakugan?: boolean | ExclusivesAbilityCardsCountOutputTypeCountBakuganArgs
    ExclusiveAbilityCardDeck?: boolean | ExclusivesAbilityCardsCountOutputTypeCountExclusiveAbilityCardDeckArgs
  }

  // Custom InputTypes
  /**
   * ExclusivesAbilityCardsCountOutputType without action
   */
  export type ExclusivesAbilityCardsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCardsCountOutputType
     */
    select?: ExclusivesAbilityCardsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ExclusivesAbilityCardsCountOutputType without action
   */
  export type ExclusivesAbilityCardsCountOutputTypeCountBakuganArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BakuganWhereInput
  }

  /**
   * ExclusivesAbilityCardsCountOutputType without action
   */
  export type ExclusivesAbilityCardsCountOutputTypeCountExclusiveAbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExclusiveAbilityCardDeckWhereInput
  }


  /**
   * Count Type GateCardsCountOutputType
   */

  export type GateCardsCountOutputType = {
    GateCardDeck: number
  }

  export type GateCardsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    GateCardDeck?: boolean | GateCardsCountOutputTypeCountGateCardDeckArgs
  }

  // Custom InputTypes
  /**
   * GateCardsCountOutputType without action
   */
  export type GateCardsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardsCountOutputType
     */
    select?: GateCardsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GateCardsCountOutputType without action
   */
  export type GateCardsCountOutputTypeCountGateCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GateCardDeckWhereInput
  }


  /**
   * Count Type DeckCountOutputType
   */

  export type DeckCountOutputType = {
    bakugans: number
    AbilityCardDeck: number
    ExclusiveAbilityCardDeck: number
    GateCardDeck: number
    Room: number
  }

  export type DeckCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bakugans?: boolean | DeckCountOutputTypeCountBakugansArgs
    AbilityCardDeck?: boolean | DeckCountOutputTypeCountAbilityCardDeckArgs
    ExclusiveAbilityCardDeck?: boolean | DeckCountOutputTypeCountExclusiveAbilityCardDeckArgs
    GateCardDeck?: boolean | DeckCountOutputTypeCountGateCardDeckArgs
    Room?: boolean | DeckCountOutputTypeCountRoomArgs
  }

  // Custom InputTypes
  /**
   * DeckCountOutputType without action
   */
  export type DeckCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DeckCountOutputType
     */
    select?: DeckCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DeckCountOutputType without action
   */
  export type DeckCountOutputTypeCountBakugansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BakuganWhereInput
  }

  /**
   * DeckCountOutputType without action
   */
  export type DeckCountOutputTypeCountAbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AbilityCardDeckWhereInput
  }

  /**
   * DeckCountOutputType without action
   */
  export type DeckCountOutputTypeCountExclusiveAbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExclusiveAbilityCardDeckWhereInput
  }

  /**
   * DeckCountOutputType without action
   */
  export type DeckCountOutputTypeCountGateCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GateCardDeckWhereInput
  }

  /**
   * DeckCountOutputType without action
   */
  export type DeckCountOutputTypeCountRoomArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomWhereInput
  }


  /**
   * Count Type RoomCountOutputType
   */

  export type RoomCountOutputType = {
    players: number
    decks: number
  }

  export type RoomCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    players?: boolean | RoomCountOutputTypeCountPlayersArgs
    decks?: boolean | RoomCountOutputTypeCountDecksArgs
  }

  // Custom InputTypes
  /**
   * RoomCountOutputType without action
   */
  export type RoomCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomCountOutputType
     */
    select?: RoomCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoomCountOutputType without action
   */
  export type RoomCountOutputTypeCountPlayersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * RoomCountOutputType without action
   */
  export type RoomCountOutputTypeCountDecksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DeckWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: boolean | null
    image: string | null
    createdAt: Date | null
    updatedAt: Date | null
    role: $Enums.Roles | null
    username: string | null
    displayUsername: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: boolean | null
    image: string | null
    createdAt: Date | null
    updatedAt: Date | null
    role: $Enums.Roles | null
    username: string | null
    displayUsername: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    emailVerified: number
    image: number
    createdAt: number
    updatedAt: number
    role: number
    username: number
    displayUsername: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    createdAt?: true
    updatedAt?: true
    role?: true
    username?: true
    displayUsername?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    createdAt?: true
    updatedAt?: true
    role?: true
    username?: true
    displayUsername?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    createdAt?: true
    updatedAt?: true
    role?: true
    username?: true
    displayUsername?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image: string | null
    createdAt: Date
    updatedAt: Date
    role: $Enums.Roles
    username: string | null
    displayUsername: string | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    role?: boolean
    username?: boolean
    displayUsername?: boolean
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    accounts?: boolean | User$accountsArgs<ExtArgs>
    Deck?: boolean | User$DeckArgs<ExtArgs>
    Rooms?: boolean | User$RoomsArgs<ExtArgs>
    victories?: boolean | User$victoriesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    role?: boolean
    username?: boolean
    displayUsername?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    role?: boolean
    username?: boolean
    displayUsername?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    role?: boolean
    username?: boolean
    displayUsername?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "emailVerified" | "image" | "createdAt" | "updatedAt" | "role" | "username" | "displayUsername", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    accounts?: boolean | User$accountsArgs<ExtArgs>
    Deck?: boolean | User$DeckArgs<ExtArgs>
    Rooms?: boolean | User$RoomsArgs<ExtArgs>
    victories?: boolean | User$victoriesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      accounts: Prisma.$AccountPayload<ExtArgs>[]
      Deck: Prisma.$DeckPayload<ExtArgs>[]
      Rooms: Prisma.$RoomPayload<ExtArgs>[]
      victories: Prisma.$RoomPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      emailVerified: boolean
      image: string | null
      createdAt: Date
      updatedAt: Date
      role: $Enums.Roles
      username: string | null
      displayUsername: string | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    accounts<T extends User$accountsArgs<ExtArgs> = {}>(args?: Subset<T, User$accountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Deck<T extends User$DeckArgs<ExtArgs> = {}>(args?: Subset<T, User$DeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Rooms<T extends User$RoomsArgs<ExtArgs> = {}>(args?: Subset<T, User$RoomsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    victories<T extends User$victoriesArgs<ExtArgs> = {}>(args?: Subset<T, User$victoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly emailVerified: FieldRef<"User", 'Boolean'>
    readonly image: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
    readonly role: FieldRef<"User", 'Roles'>
    readonly username: FieldRef<"User", 'String'>
    readonly displayUsername: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.accounts
   */
  export type User$accountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    cursor?: AccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * User.Deck
   */
  export type User$DeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    where?: DeckWhereInput
    orderBy?: DeckOrderByWithRelationInput | DeckOrderByWithRelationInput[]
    cursor?: DeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DeckScalarFieldEnum | DeckScalarFieldEnum[]
  }

  /**
   * User.Rooms
   */
  export type User$RoomsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    where?: RoomWhereInput
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    cursor?: RoomWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * User.victories
   */
  export type User$victoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    where?: RoomWhereInput
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    cursor?: RoomWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    expiresAt: Date | null
    token: string | null
    createdAt: Date | null
    updatedAt: Date | null
    ipAddress: string | null
    userAgent: string | null
    userId: string | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    expiresAt: Date | null
    token: string | null
    createdAt: Date | null
    updatedAt: Date | null
    ipAddress: string | null
    userAgent: string | null
    userId: string | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    expiresAt: number
    token: number
    createdAt: number
    updatedAt: number
    ipAddress: number
    userAgent: number
    userId: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    expiresAt?: true
    token?: true
    createdAt?: true
    updatedAt?: true
    ipAddress?: true
    userAgent?: true
    userId?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    expiresAt?: true
    token?: true
    createdAt?: true
    updatedAt?: true
    ipAddress?: true
    userAgent?: true
    userId?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    expiresAt?: true
    token?: true
    createdAt?: true
    updatedAt?: true
    ipAddress?: true
    userAgent?: true
    userId?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    expiresAt: Date
    token: string
    createdAt: Date
    updatedAt: Date
    ipAddress: string | null
    userAgent: string | null
    userId: string
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    expiresAt?: boolean
    token?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    expiresAt?: boolean
    token?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    expiresAt?: boolean
    token?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    expiresAt?: boolean
    token?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    userId?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "expiresAt" | "token" | "createdAt" | "updatedAt" | "ipAddress" | "userAgent" | "userId", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      expiresAt: Date
      token: string
      createdAt: Date
      updatedAt: Date
      ipAddress: string | null
      userAgent: string | null
      userId: string
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly expiresAt: FieldRef<"Session", 'DateTime'>
    readonly token: FieldRef<"Session", 'String'>
    readonly createdAt: FieldRef<"Session", 'DateTime'>
    readonly updatedAt: FieldRef<"Session", 'DateTime'>
    readonly ipAddress: FieldRef<"Session", 'String'>
    readonly userAgent: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model Account
   */

  export type AggregateAccount = {
    _count: AccountCountAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  export type AccountMinAggregateOutputType = {
    id: string | null
    accountId: string | null
    providerId: string | null
    userId: string | null
    accessToken: string | null
    refreshToken: string | null
    idToken: string | null
    accessTokenExpiresAt: Date | null
    refreshTokenExpiresAt: Date | null
    scope: string | null
    password: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AccountMaxAggregateOutputType = {
    id: string | null
    accountId: string | null
    providerId: string | null
    userId: string | null
    accessToken: string | null
    refreshToken: string | null
    idToken: string | null
    accessTokenExpiresAt: Date | null
    refreshTokenExpiresAt: Date | null
    scope: string | null
    password: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AccountCountAggregateOutputType = {
    id: number
    accountId: number
    providerId: number
    userId: number
    accessToken: number
    refreshToken: number
    idToken: number
    accessTokenExpiresAt: number
    refreshTokenExpiresAt: number
    scope: number
    password: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AccountMinAggregateInputType = {
    id?: true
    accountId?: true
    providerId?: true
    userId?: true
    accessToken?: true
    refreshToken?: true
    idToken?: true
    accessTokenExpiresAt?: true
    refreshTokenExpiresAt?: true
    scope?: true
    password?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AccountMaxAggregateInputType = {
    id?: true
    accountId?: true
    providerId?: true
    userId?: true
    accessToken?: true
    refreshToken?: true
    idToken?: true
    accessTokenExpiresAt?: true
    refreshTokenExpiresAt?: true
    scope?: true
    password?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AccountCountAggregateInputType = {
    id?: true
    accountId?: true
    providerId?: true
    userId?: true
    accessToken?: true
    refreshToken?: true
    idToken?: true
    accessTokenExpiresAt?: true
    refreshTokenExpiresAt?: true
    scope?: true
    password?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Account to aggregate.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Accounts
    **/
    _count?: true | AccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AccountMaxAggregateInputType
  }

  export type GetAccountAggregateType<T extends AccountAggregateArgs> = {
        [P in keyof T & keyof AggregateAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccount[P]>
      : GetScalarType<T[P], AggregateAccount[P]>
  }




  export type AccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithAggregationInput | AccountOrderByWithAggregationInput[]
    by: AccountScalarFieldEnum[] | AccountScalarFieldEnum
    having?: AccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccountCountAggregateInputType | true
    _min?: AccountMinAggregateInputType
    _max?: AccountMaxAggregateInputType
  }

  export type AccountGroupByOutputType = {
    id: string
    accountId: string
    providerId: string
    userId: string
    accessToken: string | null
    refreshToken: string | null
    idToken: string | null
    accessTokenExpiresAt: Date | null
    refreshTokenExpiresAt: Date | null
    scope: string | null
    password: string | null
    createdAt: Date
    updatedAt: Date
    _count: AccountCountAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  type GetAccountGroupByPayload<T extends AccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccountGroupByOutputType[P]>
            : GetScalarType<T[P], AccountGroupByOutputType[P]>
        }
      >
    >


  export type AccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    providerId?: boolean
    userId?: boolean
    accessToken?: boolean
    refreshToken?: boolean
    idToken?: boolean
    accessTokenExpiresAt?: boolean
    refreshTokenExpiresAt?: boolean
    scope?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    providerId?: boolean
    userId?: boolean
    accessToken?: boolean
    refreshToken?: boolean
    idToken?: boolean
    accessTokenExpiresAt?: boolean
    refreshTokenExpiresAt?: boolean
    scope?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    accountId?: boolean
    providerId?: boolean
    userId?: boolean
    accessToken?: boolean
    refreshToken?: boolean
    idToken?: boolean
    accessTokenExpiresAt?: boolean
    refreshTokenExpiresAt?: boolean
    scope?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectScalar = {
    id?: boolean
    accountId?: boolean
    providerId?: boolean
    userId?: boolean
    accessToken?: boolean
    refreshToken?: boolean
    idToken?: boolean
    accessTokenExpiresAt?: boolean
    refreshTokenExpiresAt?: boolean
    scope?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "accountId" | "providerId" | "userId" | "accessToken" | "refreshToken" | "idToken" | "accessTokenExpiresAt" | "refreshTokenExpiresAt" | "scope" | "password" | "createdAt" | "updatedAt", ExtArgs["result"]["account"]>
  export type AccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Account"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      accountId: string
      providerId: string
      userId: string
      accessToken: string | null
      refreshToken: string | null
      idToken: string | null
      accessTokenExpiresAt: Date | null
      refreshTokenExpiresAt: Date | null
      scope: string | null
      password: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["account"]>
    composites: {}
  }

  type AccountGetPayload<S extends boolean | null | undefined | AccountDefaultArgs> = $Result.GetResult<Prisma.$AccountPayload, S>

  type AccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccountCountAggregateInputType | true
    }

  export interface AccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Account'], meta: { name: 'Account' } }
    /**
     * Find zero or one Account that matches the filter.
     * @param {AccountFindUniqueArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccountFindUniqueArgs>(args: SelectSubset<T, AccountFindUniqueArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Account that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccountFindUniqueOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccountFindUniqueOrThrowArgs>(args: SelectSubset<T, AccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccountFindFirstArgs>(args?: SelectSubset<T, AccountFindFirstArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccountFindFirstOrThrowArgs>(args?: SelectSubset<T, AccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Accounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Accounts
     * const accounts = await prisma.account.findMany()
     * 
     * // Get first 10 Accounts
     * const accounts = await prisma.account.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const accountWithIdOnly = await prisma.account.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AccountFindManyArgs>(args?: SelectSubset<T, AccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Account.
     * @param {AccountCreateArgs} args - Arguments to create a Account.
     * @example
     * // Create one Account
     * const Account = await prisma.account.create({
     *   data: {
     *     // ... data to create a Account
     *   }
     * })
     * 
     */
    create<T extends AccountCreateArgs>(args: SelectSubset<T, AccountCreateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Accounts.
     * @param {AccountCreateManyArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AccountCreateManyArgs>(args?: SelectSubset<T, AccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Accounts and returns the data saved in the database.
     * @param {AccountCreateManyAndReturnArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AccountCreateManyAndReturnArgs>(args?: SelectSubset<T, AccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Account.
     * @param {AccountDeleteArgs} args - Arguments to delete one Account.
     * @example
     * // Delete one Account
     * const Account = await prisma.account.delete({
     *   where: {
     *     // ... filter to delete one Account
     *   }
     * })
     * 
     */
    delete<T extends AccountDeleteArgs>(args: SelectSubset<T, AccountDeleteArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Account.
     * @param {AccountUpdateArgs} args - Arguments to update one Account.
     * @example
     * // Update one Account
     * const account = await prisma.account.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AccountUpdateArgs>(args: SelectSubset<T, AccountUpdateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Accounts.
     * @param {AccountDeleteManyArgs} args - Arguments to filter Accounts to delete.
     * @example
     * // Delete a few Accounts
     * const { count } = await prisma.account.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AccountDeleteManyArgs>(args?: SelectSubset<T, AccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AccountUpdateManyArgs>(args: SelectSubset<T, AccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts and returns the data updated in the database.
     * @param {AccountUpdateManyAndReturnArgs} args - Arguments to update many Accounts.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AccountUpdateManyAndReturnArgs>(args: SelectSubset<T, AccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Account.
     * @param {AccountUpsertArgs} args - Arguments to update or create a Account.
     * @example
     * // Update or create a Account
     * const account = await prisma.account.upsert({
     *   create: {
     *     // ... data to create a Account
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Account we want to update
     *   }
     * })
     */
    upsert<T extends AccountUpsertArgs>(args: SelectSubset<T, AccountUpsertArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountCountArgs} args - Arguments to filter Accounts to count.
     * @example
     * // Count the number of Accounts
     * const count = await prisma.account.count({
     *   where: {
     *     // ... the filter for the Accounts we want to count
     *   }
     * })
    **/
    count<T extends AccountCountArgs>(
      args?: Subset<T, AccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AccountAggregateArgs>(args: Subset<T, AccountAggregateArgs>): Prisma.PrismaPromise<GetAccountAggregateType<T>>

    /**
     * Group by Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccountGroupByArgs['orderBy'] }
        : { orderBy?: AccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Account model
   */
  readonly fields: AccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Account.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Account model
   */
  interface AccountFieldRefs {
    readonly id: FieldRef<"Account", 'String'>
    readonly accountId: FieldRef<"Account", 'String'>
    readonly providerId: FieldRef<"Account", 'String'>
    readonly userId: FieldRef<"Account", 'String'>
    readonly accessToken: FieldRef<"Account", 'String'>
    readonly refreshToken: FieldRef<"Account", 'String'>
    readonly idToken: FieldRef<"Account", 'String'>
    readonly accessTokenExpiresAt: FieldRef<"Account", 'DateTime'>
    readonly refreshTokenExpiresAt: FieldRef<"Account", 'DateTime'>
    readonly scope: FieldRef<"Account", 'String'>
    readonly password: FieldRef<"Account", 'String'>
    readonly createdAt: FieldRef<"Account", 'DateTime'>
    readonly updatedAt: FieldRef<"Account", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Account findUnique
   */
  export type AccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findUniqueOrThrow
   */
  export type AccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findFirst
   */
  export type AccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findFirstOrThrow
   */
  export type AccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findMany
   */
  export type AccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Accounts to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account create
   */
  export type AccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to create a Account.
     */
    data: XOR<AccountCreateInput, AccountUncheckedCreateInput>
  }

  /**
   * Account createMany
   */
  export type AccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Account createManyAndReturn
   */
  export type AccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account update
   */
  export type AccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to update a Account.
     */
    data: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
    /**
     * Choose, which Account to update.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account updateMany
   */
  export type AccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
  }

  /**
   * Account updateManyAndReturn
   */
  export type AccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account upsert
   */
  export type AccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The filter to search for the Account to update in case it exists.
     */
    where: AccountWhereUniqueInput
    /**
     * In case the Account found by the `where` argument doesn't exist, create a new Account with this data.
     */
    create: XOR<AccountCreateInput, AccountUncheckedCreateInput>
    /**
     * In case the Account was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
  }

  /**
   * Account delete
   */
  export type AccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter which Account to delete.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account deleteMany
   */
  export type AccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Accounts to delete
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to delete.
     */
    limit?: number
  }

  /**
   * Account without action
   */
  export type AccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
  }


  /**
   * Model Verification
   */

  export type AggregateVerification = {
    _count: VerificationCountAggregateOutputType | null
    _min: VerificationMinAggregateOutputType | null
    _max: VerificationMaxAggregateOutputType | null
  }

  export type VerificationMinAggregateOutputType = {
    id: string | null
    identifier: string | null
    value: string | null
    expiresAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VerificationMaxAggregateOutputType = {
    id: string | null
    identifier: string | null
    value: string | null
    expiresAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VerificationCountAggregateOutputType = {
    id: number
    identifier: number
    value: number
    expiresAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VerificationMinAggregateInputType = {
    id?: true
    identifier?: true
    value?: true
    expiresAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VerificationMaxAggregateInputType = {
    id?: true
    identifier?: true
    value?: true
    expiresAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VerificationCountAggregateInputType = {
    id?: true
    identifier?: true
    value?: true
    expiresAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VerificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Verification to aggregate.
     */
    where?: VerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Verifications to fetch.
     */
    orderBy?: VerificationOrderByWithRelationInput | VerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Verifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Verifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Verifications
    **/
    _count?: true | VerificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VerificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VerificationMaxAggregateInputType
  }

  export type GetVerificationAggregateType<T extends VerificationAggregateArgs> = {
        [P in keyof T & keyof AggregateVerification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVerification[P]>
      : GetScalarType<T[P], AggregateVerification[P]>
  }




  export type VerificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VerificationWhereInput
    orderBy?: VerificationOrderByWithAggregationInput | VerificationOrderByWithAggregationInput[]
    by: VerificationScalarFieldEnum[] | VerificationScalarFieldEnum
    having?: VerificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VerificationCountAggregateInputType | true
    _min?: VerificationMinAggregateInputType
    _max?: VerificationMaxAggregateInputType
  }

  export type VerificationGroupByOutputType = {
    id: string
    identifier: string
    value: string
    expiresAt: Date
    createdAt: Date | null
    updatedAt: Date | null
    _count: VerificationCountAggregateOutputType | null
    _min: VerificationMinAggregateOutputType | null
    _max: VerificationMaxAggregateOutputType | null
  }

  type GetVerificationGroupByPayload<T extends VerificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VerificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VerificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VerificationGroupByOutputType[P]>
            : GetScalarType<T[P], VerificationGroupByOutputType[P]>
        }
      >
    >


  export type VerificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    identifier?: boolean
    value?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["verification"]>

  export type VerificationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    identifier?: boolean
    value?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["verification"]>

  export type VerificationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    identifier?: boolean
    value?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["verification"]>

  export type VerificationSelectScalar = {
    id?: boolean
    identifier?: boolean
    value?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VerificationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "identifier" | "value" | "expiresAt" | "createdAt" | "updatedAt", ExtArgs["result"]["verification"]>

  export type $VerificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Verification"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      identifier: string
      value: string
      expiresAt: Date
      createdAt: Date | null
      updatedAt: Date | null
    }, ExtArgs["result"]["verification"]>
    composites: {}
  }

  type VerificationGetPayload<S extends boolean | null | undefined | VerificationDefaultArgs> = $Result.GetResult<Prisma.$VerificationPayload, S>

  type VerificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VerificationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VerificationCountAggregateInputType | true
    }

  export interface VerificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Verification'], meta: { name: 'Verification' } }
    /**
     * Find zero or one Verification that matches the filter.
     * @param {VerificationFindUniqueArgs} args - Arguments to find a Verification
     * @example
     * // Get one Verification
     * const verification = await prisma.verification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VerificationFindUniqueArgs>(args: SelectSubset<T, VerificationFindUniqueArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Verification that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VerificationFindUniqueOrThrowArgs} args - Arguments to find a Verification
     * @example
     * // Get one Verification
     * const verification = await prisma.verification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VerificationFindUniqueOrThrowArgs>(args: SelectSubset<T, VerificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Verification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationFindFirstArgs} args - Arguments to find a Verification
     * @example
     * // Get one Verification
     * const verification = await prisma.verification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VerificationFindFirstArgs>(args?: SelectSubset<T, VerificationFindFirstArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Verification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationFindFirstOrThrowArgs} args - Arguments to find a Verification
     * @example
     * // Get one Verification
     * const verification = await prisma.verification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VerificationFindFirstOrThrowArgs>(args?: SelectSubset<T, VerificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Verifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Verifications
     * const verifications = await prisma.verification.findMany()
     * 
     * // Get first 10 Verifications
     * const verifications = await prisma.verification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const verificationWithIdOnly = await prisma.verification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VerificationFindManyArgs>(args?: SelectSubset<T, VerificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Verification.
     * @param {VerificationCreateArgs} args - Arguments to create a Verification.
     * @example
     * // Create one Verification
     * const Verification = await prisma.verification.create({
     *   data: {
     *     // ... data to create a Verification
     *   }
     * })
     * 
     */
    create<T extends VerificationCreateArgs>(args: SelectSubset<T, VerificationCreateArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Verifications.
     * @param {VerificationCreateManyArgs} args - Arguments to create many Verifications.
     * @example
     * // Create many Verifications
     * const verification = await prisma.verification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VerificationCreateManyArgs>(args?: SelectSubset<T, VerificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Verifications and returns the data saved in the database.
     * @param {VerificationCreateManyAndReturnArgs} args - Arguments to create many Verifications.
     * @example
     * // Create many Verifications
     * const verification = await prisma.verification.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Verifications and only return the `id`
     * const verificationWithIdOnly = await prisma.verification.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VerificationCreateManyAndReturnArgs>(args?: SelectSubset<T, VerificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Verification.
     * @param {VerificationDeleteArgs} args - Arguments to delete one Verification.
     * @example
     * // Delete one Verification
     * const Verification = await prisma.verification.delete({
     *   where: {
     *     // ... filter to delete one Verification
     *   }
     * })
     * 
     */
    delete<T extends VerificationDeleteArgs>(args: SelectSubset<T, VerificationDeleteArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Verification.
     * @param {VerificationUpdateArgs} args - Arguments to update one Verification.
     * @example
     * // Update one Verification
     * const verification = await prisma.verification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VerificationUpdateArgs>(args: SelectSubset<T, VerificationUpdateArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Verifications.
     * @param {VerificationDeleteManyArgs} args - Arguments to filter Verifications to delete.
     * @example
     * // Delete a few Verifications
     * const { count } = await prisma.verification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VerificationDeleteManyArgs>(args?: SelectSubset<T, VerificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Verifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Verifications
     * const verification = await prisma.verification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VerificationUpdateManyArgs>(args: SelectSubset<T, VerificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Verifications and returns the data updated in the database.
     * @param {VerificationUpdateManyAndReturnArgs} args - Arguments to update many Verifications.
     * @example
     * // Update many Verifications
     * const verification = await prisma.verification.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Verifications and only return the `id`
     * const verificationWithIdOnly = await prisma.verification.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VerificationUpdateManyAndReturnArgs>(args: SelectSubset<T, VerificationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Verification.
     * @param {VerificationUpsertArgs} args - Arguments to update or create a Verification.
     * @example
     * // Update or create a Verification
     * const verification = await prisma.verification.upsert({
     *   create: {
     *     // ... data to create a Verification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Verification we want to update
     *   }
     * })
     */
    upsert<T extends VerificationUpsertArgs>(args: SelectSubset<T, VerificationUpsertArgs<ExtArgs>>): Prisma__VerificationClient<$Result.GetResult<Prisma.$VerificationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Verifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationCountArgs} args - Arguments to filter Verifications to count.
     * @example
     * // Count the number of Verifications
     * const count = await prisma.verification.count({
     *   where: {
     *     // ... the filter for the Verifications we want to count
     *   }
     * })
    **/
    count<T extends VerificationCountArgs>(
      args?: Subset<T, VerificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VerificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Verification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VerificationAggregateArgs>(args: Subset<T, VerificationAggregateArgs>): Prisma.PrismaPromise<GetVerificationAggregateType<T>>

    /**
     * Group by Verification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VerificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VerificationGroupByArgs['orderBy'] }
        : { orderBy?: VerificationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VerificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Verification model
   */
  readonly fields: VerificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Verification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VerificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Verification model
   */
  interface VerificationFieldRefs {
    readonly id: FieldRef<"Verification", 'String'>
    readonly identifier: FieldRef<"Verification", 'String'>
    readonly value: FieldRef<"Verification", 'String'>
    readonly expiresAt: FieldRef<"Verification", 'DateTime'>
    readonly createdAt: FieldRef<"Verification", 'DateTime'>
    readonly updatedAt: FieldRef<"Verification", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Verification findUnique
   */
  export type VerificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * Filter, which Verification to fetch.
     */
    where: VerificationWhereUniqueInput
  }

  /**
   * Verification findUniqueOrThrow
   */
  export type VerificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * Filter, which Verification to fetch.
     */
    where: VerificationWhereUniqueInput
  }

  /**
   * Verification findFirst
   */
  export type VerificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * Filter, which Verification to fetch.
     */
    where?: VerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Verifications to fetch.
     */
    orderBy?: VerificationOrderByWithRelationInput | VerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Verifications.
     */
    cursor?: VerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Verifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Verifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Verifications.
     */
    distinct?: VerificationScalarFieldEnum | VerificationScalarFieldEnum[]
  }

  /**
   * Verification findFirstOrThrow
   */
  export type VerificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * Filter, which Verification to fetch.
     */
    where?: VerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Verifications to fetch.
     */
    orderBy?: VerificationOrderByWithRelationInput | VerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Verifications.
     */
    cursor?: VerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Verifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Verifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Verifications.
     */
    distinct?: VerificationScalarFieldEnum | VerificationScalarFieldEnum[]
  }

  /**
   * Verification findMany
   */
  export type VerificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * Filter, which Verifications to fetch.
     */
    where?: VerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Verifications to fetch.
     */
    orderBy?: VerificationOrderByWithRelationInput | VerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Verifications.
     */
    cursor?: VerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Verifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Verifications.
     */
    skip?: number
    distinct?: VerificationScalarFieldEnum | VerificationScalarFieldEnum[]
  }

  /**
   * Verification create
   */
  export type VerificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * The data needed to create a Verification.
     */
    data: XOR<VerificationCreateInput, VerificationUncheckedCreateInput>
  }

  /**
   * Verification createMany
   */
  export type VerificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Verifications.
     */
    data: VerificationCreateManyInput | VerificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Verification createManyAndReturn
   */
  export type VerificationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * The data used to create many Verifications.
     */
    data: VerificationCreateManyInput | VerificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Verification update
   */
  export type VerificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * The data needed to update a Verification.
     */
    data: XOR<VerificationUpdateInput, VerificationUncheckedUpdateInput>
    /**
     * Choose, which Verification to update.
     */
    where: VerificationWhereUniqueInput
  }

  /**
   * Verification updateMany
   */
  export type VerificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Verifications.
     */
    data: XOR<VerificationUpdateManyMutationInput, VerificationUncheckedUpdateManyInput>
    /**
     * Filter which Verifications to update
     */
    where?: VerificationWhereInput
    /**
     * Limit how many Verifications to update.
     */
    limit?: number
  }

  /**
   * Verification updateManyAndReturn
   */
  export type VerificationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * The data used to update Verifications.
     */
    data: XOR<VerificationUpdateManyMutationInput, VerificationUncheckedUpdateManyInput>
    /**
     * Filter which Verifications to update
     */
    where?: VerificationWhereInput
    /**
     * Limit how many Verifications to update.
     */
    limit?: number
  }

  /**
   * Verification upsert
   */
  export type VerificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * The filter to search for the Verification to update in case it exists.
     */
    where: VerificationWhereUniqueInput
    /**
     * In case the Verification found by the `where` argument doesn't exist, create a new Verification with this data.
     */
    create: XOR<VerificationCreateInput, VerificationUncheckedCreateInput>
    /**
     * In case the Verification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VerificationUpdateInput, VerificationUncheckedUpdateInput>
  }

  /**
   * Verification delete
   */
  export type VerificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
    /**
     * Filter which Verification to delete.
     */
    where: VerificationWhereUniqueInput
  }

  /**
   * Verification deleteMany
   */
  export type VerificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Verifications to delete
     */
    where?: VerificationWhereInput
    /**
     * Limit how many Verifications to delete.
     */
    limit?: number
  }

  /**
   * Verification without action
   */
  export type VerificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Verification
     */
    select?: VerificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Verification
     */
    omit?: VerificationOmit<ExtArgs> | null
  }


  /**
   * Model Bakugan
   */

  export type AggregateBakugan = {
    _count: BakuganCountAggregateOutputType | null
    _avg: BakuganAvgAggregateOutputType | null
    _sum: BakuganSumAggregateOutputType | null
    _min: BakuganMinAggregateOutputType | null
    _max: BakuganMaxAggregateOutputType | null
  }

  export type BakuganAvgAggregateOutputType = {
    niveauDePuissance: number | null
  }

  export type BakuganSumAggregateOutputType = {
    niveauDePuissance: number | null
  }

  export type BakuganMinAggregateOutputType = {
    id: string | null
    nom: string | null
    attribut: $Enums.Attribut | null
    niveauDePuissance: number | null
    image: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deckId: string | null
  }

  export type BakuganMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    attribut: $Enums.Attribut | null
    niveauDePuissance: number | null
    image: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deckId: string | null
  }

  export type BakuganCountAggregateOutputType = {
    id: number
    nom: number
    attribut: number
    niveauDePuissance: number
    image: number
    createdAt: number
    updatedAt: number
    deckId: number
    _all: number
  }


  export type BakuganAvgAggregateInputType = {
    niveauDePuissance?: true
  }

  export type BakuganSumAggregateInputType = {
    niveauDePuissance?: true
  }

  export type BakuganMinAggregateInputType = {
    id?: true
    nom?: true
    attribut?: true
    niveauDePuissance?: true
    image?: true
    createdAt?: true
    updatedAt?: true
    deckId?: true
  }

  export type BakuganMaxAggregateInputType = {
    id?: true
    nom?: true
    attribut?: true
    niveauDePuissance?: true
    image?: true
    createdAt?: true
    updatedAt?: true
    deckId?: true
  }

  export type BakuganCountAggregateInputType = {
    id?: true
    nom?: true
    attribut?: true
    niveauDePuissance?: true
    image?: true
    createdAt?: true
    updatedAt?: true
    deckId?: true
    _all?: true
  }

  export type BakuganAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bakugan to aggregate.
     */
    where?: BakuganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bakugans to fetch.
     */
    orderBy?: BakuganOrderByWithRelationInput | BakuganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BakuganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bakugans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bakugans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Bakugans
    **/
    _count?: true | BakuganCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BakuganAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BakuganSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BakuganMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BakuganMaxAggregateInputType
  }

  export type GetBakuganAggregateType<T extends BakuganAggregateArgs> = {
        [P in keyof T & keyof AggregateBakugan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBakugan[P]>
      : GetScalarType<T[P], AggregateBakugan[P]>
  }




  export type BakuganGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BakuganWhereInput
    orderBy?: BakuganOrderByWithAggregationInput | BakuganOrderByWithAggregationInput[]
    by: BakuganScalarFieldEnum[] | BakuganScalarFieldEnum
    having?: BakuganScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BakuganCountAggregateInputType | true
    _avg?: BakuganAvgAggregateInputType
    _sum?: BakuganSumAggregateInputType
    _min?: BakuganMinAggregateInputType
    _max?: BakuganMaxAggregateInputType
  }

  export type BakuganGroupByOutputType = {
    id: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance: number
    image: string
    createdAt: Date
    updatedAt: Date
    deckId: string | null
    _count: BakuganCountAggregateOutputType | null
    _avg: BakuganAvgAggregateOutputType | null
    _sum: BakuganSumAggregateOutputType | null
    _min: BakuganMinAggregateOutputType | null
    _max: BakuganMaxAggregateOutputType | null
  }

  type GetBakuganGroupByPayload<T extends BakuganGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BakuganGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BakuganGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BakuganGroupByOutputType[P]>
            : GetScalarType<T[P], BakuganGroupByOutputType[P]>
        }
      >
    >


  export type BakuganSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    attribut?: boolean
    niveauDePuissance?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deckId?: boolean
    ExclusivesAbilityCards?: boolean | Bakugan$ExclusivesAbilityCardsArgs<ExtArgs>
    Deck?: boolean | Bakugan$DeckArgs<ExtArgs>
    _count?: boolean | BakuganCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bakugan"]>

  export type BakuganSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    attribut?: boolean
    niveauDePuissance?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deckId?: boolean
  }, ExtArgs["result"]["bakugan"]>

  export type BakuganSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    attribut?: boolean
    niveauDePuissance?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deckId?: boolean
  }, ExtArgs["result"]["bakugan"]>

  export type BakuganSelectScalar = {
    id?: boolean
    nom?: boolean
    attribut?: boolean
    niveauDePuissance?: boolean
    image?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deckId?: boolean
  }

  export type BakuganOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "attribut" | "niveauDePuissance" | "image" | "createdAt" | "updatedAt" | "deckId", ExtArgs["result"]["bakugan"]>
  export type BakuganInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ExclusivesAbilityCards?: boolean | Bakugan$ExclusivesAbilityCardsArgs<ExtArgs>
    Deck?: boolean | Bakugan$DeckArgs<ExtArgs>
    _count?: boolean | BakuganCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BakuganIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type BakuganIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $BakuganPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bakugan"
    objects: {
      ExclusivesAbilityCards: Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>[]
      Deck: Prisma.$DeckPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      attribut: $Enums.Attribut
      niveauDePuissance: number
      image: string
      createdAt: Date
      updatedAt: Date
      deckId: string | null
    }, ExtArgs["result"]["bakugan"]>
    composites: {}
  }

  type BakuganGetPayload<S extends boolean | null | undefined | BakuganDefaultArgs> = $Result.GetResult<Prisma.$BakuganPayload, S>

  type BakuganCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BakuganFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BakuganCountAggregateInputType | true
    }

  export interface BakuganDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Bakugan'], meta: { name: 'Bakugan' } }
    /**
     * Find zero or one Bakugan that matches the filter.
     * @param {BakuganFindUniqueArgs} args - Arguments to find a Bakugan
     * @example
     * // Get one Bakugan
     * const bakugan = await prisma.bakugan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BakuganFindUniqueArgs>(args: SelectSubset<T, BakuganFindUniqueArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Bakugan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BakuganFindUniqueOrThrowArgs} args - Arguments to find a Bakugan
     * @example
     * // Get one Bakugan
     * const bakugan = await prisma.bakugan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BakuganFindUniqueOrThrowArgs>(args: SelectSubset<T, BakuganFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bakugan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BakuganFindFirstArgs} args - Arguments to find a Bakugan
     * @example
     * // Get one Bakugan
     * const bakugan = await prisma.bakugan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BakuganFindFirstArgs>(args?: SelectSubset<T, BakuganFindFirstArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bakugan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BakuganFindFirstOrThrowArgs} args - Arguments to find a Bakugan
     * @example
     * // Get one Bakugan
     * const bakugan = await prisma.bakugan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BakuganFindFirstOrThrowArgs>(args?: SelectSubset<T, BakuganFindFirstOrThrowArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Bakugans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BakuganFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Bakugans
     * const bakugans = await prisma.bakugan.findMany()
     * 
     * // Get first 10 Bakugans
     * const bakugans = await prisma.bakugan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bakuganWithIdOnly = await prisma.bakugan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BakuganFindManyArgs>(args?: SelectSubset<T, BakuganFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Bakugan.
     * @param {BakuganCreateArgs} args - Arguments to create a Bakugan.
     * @example
     * // Create one Bakugan
     * const Bakugan = await prisma.bakugan.create({
     *   data: {
     *     // ... data to create a Bakugan
     *   }
     * })
     * 
     */
    create<T extends BakuganCreateArgs>(args: SelectSubset<T, BakuganCreateArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Bakugans.
     * @param {BakuganCreateManyArgs} args - Arguments to create many Bakugans.
     * @example
     * // Create many Bakugans
     * const bakugan = await prisma.bakugan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BakuganCreateManyArgs>(args?: SelectSubset<T, BakuganCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Bakugans and returns the data saved in the database.
     * @param {BakuganCreateManyAndReturnArgs} args - Arguments to create many Bakugans.
     * @example
     * // Create many Bakugans
     * const bakugan = await prisma.bakugan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Bakugans and only return the `id`
     * const bakuganWithIdOnly = await prisma.bakugan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BakuganCreateManyAndReturnArgs>(args?: SelectSubset<T, BakuganCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Bakugan.
     * @param {BakuganDeleteArgs} args - Arguments to delete one Bakugan.
     * @example
     * // Delete one Bakugan
     * const Bakugan = await prisma.bakugan.delete({
     *   where: {
     *     // ... filter to delete one Bakugan
     *   }
     * })
     * 
     */
    delete<T extends BakuganDeleteArgs>(args: SelectSubset<T, BakuganDeleteArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Bakugan.
     * @param {BakuganUpdateArgs} args - Arguments to update one Bakugan.
     * @example
     * // Update one Bakugan
     * const bakugan = await prisma.bakugan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BakuganUpdateArgs>(args: SelectSubset<T, BakuganUpdateArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Bakugans.
     * @param {BakuganDeleteManyArgs} args - Arguments to filter Bakugans to delete.
     * @example
     * // Delete a few Bakugans
     * const { count } = await prisma.bakugan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BakuganDeleteManyArgs>(args?: SelectSubset<T, BakuganDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bakugans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BakuganUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Bakugans
     * const bakugan = await prisma.bakugan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BakuganUpdateManyArgs>(args: SelectSubset<T, BakuganUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bakugans and returns the data updated in the database.
     * @param {BakuganUpdateManyAndReturnArgs} args - Arguments to update many Bakugans.
     * @example
     * // Update many Bakugans
     * const bakugan = await prisma.bakugan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Bakugans and only return the `id`
     * const bakuganWithIdOnly = await prisma.bakugan.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BakuganUpdateManyAndReturnArgs>(args: SelectSubset<T, BakuganUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Bakugan.
     * @param {BakuganUpsertArgs} args - Arguments to update or create a Bakugan.
     * @example
     * // Update or create a Bakugan
     * const bakugan = await prisma.bakugan.upsert({
     *   create: {
     *     // ... data to create a Bakugan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bakugan we want to update
     *   }
     * })
     */
    upsert<T extends BakuganUpsertArgs>(args: SelectSubset<T, BakuganUpsertArgs<ExtArgs>>): Prisma__BakuganClient<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Bakugans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BakuganCountArgs} args - Arguments to filter Bakugans to count.
     * @example
     * // Count the number of Bakugans
     * const count = await prisma.bakugan.count({
     *   where: {
     *     // ... the filter for the Bakugans we want to count
     *   }
     * })
    **/
    count<T extends BakuganCountArgs>(
      args?: Subset<T, BakuganCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BakuganCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bakugan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BakuganAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BakuganAggregateArgs>(args: Subset<T, BakuganAggregateArgs>): Prisma.PrismaPromise<GetBakuganAggregateType<T>>

    /**
     * Group by Bakugan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BakuganGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BakuganGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BakuganGroupByArgs['orderBy'] }
        : { orderBy?: BakuganGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BakuganGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBakuganGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Bakugan model
   */
  readonly fields: BakuganFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Bakugan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BakuganClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ExclusivesAbilityCards<T extends Bakugan$ExclusivesAbilityCardsArgs<ExtArgs> = {}>(args?: Subset<T, Bakugan$ExclusivesAbilityCardsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Deck<T extends Bakugan$DeckArgs<ExtArgs> = {}>(args?: Subset<T, Bakugan$DeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Bakugan model
   */
  interface BakuganFieldRefs {
    readonly id: FieldRef<"Bakugan", 'String'>
    readonly nom: FieldRef<"Bakugan", 'String'>
    readonly attribut: FieldRef<"Bakugan", 'Attribut'>
    readonly niveauDePuissance: FieldRef<"Bakugan", 'Int'>
    readonly image: FieldRef<"Bakugan", 'String'>
    readonly createdAt: FieldRef<"Bakugan", 'DateTime'>
    readonly updatedAt: FieldRef<"Bakugan", 'DateTime'>
    readonly deckId: FieldRef<"Bakugan", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Bakugan findUnique
   */
  export type BakuganFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * Filter, which Bakugan to fetch.
     */
    where: BakuganWhereUniqueInput
  }

  /**
   * Bakugan findUniqueOrThrow
   */
  export type BakuganFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * Filter, which Bakugan to fetch.
     */
    where: BakuganWhereUniqueInput
  }

  /**
   * Bakugan findFirst
   */
  export type BakuganFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * Filter, which Bakugan to fetch.
     */
    where?: BakuganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bakugans to fetch.
     */
    orderBy?: BakuganOrderByWithRelationInput | BakuganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bakugans.
     */
    cursor?: BakuganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bakugans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bakugans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bakugans.
     */
    distinct?: BakuganScalarFieldEnum | BakuganScalarFieldEnum[]
  }

  /**
   * Bakugan findFirstOrThrow
   */
  export type BakuganFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * Filter, which Bakugan to fetch.
     */
    where?: BakuganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bakugans to fetch.
     */
    orderBy?: BakuganOrderByWithRelationInput | BakuganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bakugans.
     */
    cursor?: BakuganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bakugans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bakugans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bakugans.
     */
    distinct?: BakuganScalarFieldEnum | BakuganScalarFieldEnum[]
  }

  /**
   * Bakugan findMany
   */
  export type BakuganFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * Filter, which Bakugans to fetch.
     */
    where?: BakuganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bakugans to fetch.
     */
    orderBy?: BakuganOrderByWithRelationInput | BakuganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Bakugans.
     */
    cursor?: BakuganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bakugans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bakugans.
     */
    skip?: number
    distinct?: BakuganScalarFieldEnum | BakuganScalarFieldEnum[]
  }

  /**
   * Bakugan create
   */
  export type BakuganCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * The data needed to create a Bakugan.
     */
    data: XOR<BakuganCreateInput, BakuganUncheckedCreateInput>
  }

  /**
   * Bakugan createMany
   */
  export type BakuganCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Bakugans.
     */
    data: BakuganCreateManyInput | BakuganCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bakugan createManyAndReturn
   */
  export type BakuganCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * The data used to create many Bakugans.
     */
    data: BakuganCreateManyInput | BakuganCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bakugan update
   */
  export type BakuganUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * The data needed to update a Bakugan.
     */
    data: XOR<BakuganUpdateInput, BakuganUncheckedUpdateInput>
    /**
     * Choose, which Bakugan to update.
     */
    where: BakuganWhereUniqueInput
  }

  /**
   * Bakugan updateMany
   */
  export type BakuganUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Bakugans.
     */
    data: XOR<BakuganUpdateManyMutationInput, BakuganUncheckedUpdateManyInput>
    /**
     * Filter which Bakugans to update
     */
    where?: BakuganWhereInput
    /**
     * Limit how many Bakugans to update.
     */
    limit?: number
  }

  /**
   * Bakugan updateManyAndReturn
   */
  export type BakuganUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * The data used to update Bakugans.
     */
    data: XOR<BakuganUpdateManyMutationInput, BakuganUncheckedUpdateManyInput>
    /**
     * Filter which Bakugans to update
     */
    where?: BakuganWhereInput
    /**
     * Limit how many Bakugans to update.
     */
    limit?: number
  }

  /**
   * Bakugan upsert
   */
  export type BakuganUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * The filter to search for the Bakugan to update in case it exists.
     */
    where: BakuganWhereUniqueInput
    /**
     * In case the Bakugan found by the `where` argument doesn't exist, create a new Bakugan with this data.
     */
    create: XOR<BakuganCreateInput, BakuganUncheckedCreateInput>
    /**
     * In case the Bakugan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BakuganUpdateInput, BakuganUncheckedUpdateInput>
  }

  /**
   * Bakugan delete
   */
  export type BakuganDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    /**
     * Filter which Bakugan to delete.
     */
    where: BakuganWhereUniqueInput
  }

  /**
   * Bakugan deleteMany
   */
  export type BakuganDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bakugans to delete
     */
    where?: BakuganWhereInput
    /**
     * Limit how many Bakugans to delete.
     */
    limit?: number
  }

  /**
   * Bakugan.ExclusivesAbilityCards
   */
  export type Bakugan$ExclusivesAbilityCardsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    where?: ExclusivesAbilityCardsWhereInput
    orderBy?: ExclusivesAbilityCardsOrderByWithRelationInput | ExclusivesAbilityCardsOrderByWithRelationInput[]
    cursor?: ExclusivesAbilityCardsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExclusivesAbilityCardsScalarFieldEnum | ExclusivesAbilityCardsScalarFieldEnum[]
  }

  /**
   * Bakugan.Deck
   */
  export type Bakugan$DeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    where?: DeckWhereInput
    orderBy?: DeckOrderByWithRelationInput | DeckOrderByWithRelationInput[]
    cursor?: DeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DeckScalarFieldEnum | DeckScalarFieldEnum[]
  }

  /**
   * Bakugan without action
   */
  export type BakuganDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
  }


  /**
   * Model AbilityCard
   */

  export type AggregateAbilityCard = {
    _count: AbilityCardCountAggregateOutputType | null
    _avg: AbilityCardAvgAggregateOutputType | null
    _sum: AbilityCardSumAggregateOutputType | null
    _min: AbilityCardMinAggregateOutputType | null
    _max: AbilityCardMaxAggregateOutputType | null
  }

  export type AbilityCardAvgAggregateOutputType = {
    maxPerDeck: number | null
  }

  export type AbilityCardSumAggregateOutputType = {
    maxPerDeck: number | null
  }

  export type AbilityCardMinAggregateOutputType = {
    id: string | null
    nom: string | null
    description: string | null
    maxPerDeck: number | null
    key: string | null
    attributs: $Enums.Attribut | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AbilityCardMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    description: string | null
    maxPerDeck: number | null
    key: string | null
    attributs: $Enums.Attribut | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AbilityCardCountAggregateOutputType = {
    id: number
    nom: number
    description: number
    maxPerDeck: number
    key: number
    attributs: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AbilityCardAvgAggregateInputType = {
    maxPerDeck?: true
  }

  export type AbilityCardSumAggregateInputType = {
    maxPerDeck?: true
  }

  export type AbilityCardMinAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    attributs?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AbilityCardMaxAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    attributs?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AbilityCardCountAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    attributs?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AbilityCardAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AbilityCard to aggregate.
     */
    where?: AbilityCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCards to fetch.
     */
    orderBy?: AbilityCardOrderByWithRelationInput | AbilityCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AbilityCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AbilityCards
    **/
    _count?: true | AbilityCardCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AbilityCardAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AbilityCardSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AbilityCardMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AbilityCardMaxAggregateInputType
  }

  export type GetAbilityCardAggregateType<T extends AbilityCardAggregateArgs> = {
        [P in keyof T & keyof AggregateAbilityCard]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAbilityCard[P]>
      : GetScalarType<T[P], AggregateAbilityCard[P]>
  }




  export type AbilityCardGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AbilityCardWhereInput
    orderBy?: AbilityCardOrderByWithAggregationInput | AbilityCardOrderByWithAggregationInput[]
    by: AbilityCardScalarFieldEnum[] | AbilityCardScalarFieldEnum
    having?: AbilityCardScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AbilityCardCountAggregateInputType | true
    _avg?: AbilityCardAvgAggregateInputType
    _sum?: AbilityCardSumAggregateInputType
    _min?: AbilityCardMinAggregateInputType
    _max?: AbilityCardMaxAggregateInputType
  }

  export type AbilityCardGroupByOutputType = {
    id: string
    nom: string
    description: string
    maxPerDeck: number
    key: string
    attributs: $Enums.Attribut
    createdAt: Date
    updatedAt: Date
    _count: AbilityCardCountAggregateOutputType | null
    _avg: AbilityCardAvgAggregateOutputType | null
    _sum: AbilityCardSumAggregateOutputType | null
    _min: AbilityCardMinAggregateOutputType | null
    _max: AbilityCardMaxAggregateOutputType | null
  }

  type GetAbilityCardGroupByPayload<T extends AbilityCardGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AbilityCardGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AbilityCardGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AbilityCardGroupByOutputType[P]>
            : GetScalarType<T[P], AbilityCardGroupByOutputType[P]>
        }
      >
    >


  export type AbilityCardSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    attributs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    AbilityCardDeck?: boolean | AbilityCard$AbilityCardDeckArgs<ExtArgs>
    _count?: boolean | AbilityCardCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["abilityCard"]>

  export type AbilityCardSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    attributs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["abilityCard"]>

  export type AbilityCardSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    attributs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["abilityCard"]>

  export type AbilityCardSelectScalar = {
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    attributs?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AbilityCardOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "description" | "maxPerDeck" | "key" | "attributs" | "createdAt" | "updatedAt", ExtArgs["result"]["abilityCard"]>
  export type AbilityCardInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    AbilityCardDeck?: boolean | AbilityCard$AbilityCardDeckArgs<ExtArgs>
    _count?: boolean | AbilityCardCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AbilityCardIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AbilityCardIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AbilityCardPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AbilityCard"
    objects: {
      AbilityCardDeck: Prisma.$AbilityCardDeckPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      description: string
      maxPerDeck: number
      key: string
      attributs: $Enums.Attribut
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["abilityCard"]>
    composites: {}
  }

  type AbilityCardGetPayload<S extends boolean | null | undefined | AbilityCardDefaultArgs> = $Result.GetResult<Prisma.$AbilityCardPayload, S>

  type AbilityCardCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AbilityCardFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AbilityCardCountAggregateInputType | true
    }

  export interface AbilityCardDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AbilityCard'], meta: { name: 'AbilityCard' } }
    /**
     * Find zero or one AbilityCard that matches the filter.
     * @param {AbilityCardFindUniqueArgs} args - Arguments to find a AbilityCard
     * @example
     * // Get one AbilityCard
     * const abilityCard = await prisma.abilityCard.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AbilityCardFindUniqueArgs>(args: SelectSubset<T, AbilityCardFindUniqueArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AbilityCard that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AbilityCardFindUniqueOrThrowArgs} args - Arguments to find a AbilityCard
     * @example
     * // Get one AbilityCard
     * const abilityCard = await prisma.abilityCard.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AbilityCardFindUniqueOrThrowArgs>(args: SelectSubset<T, AbilityCardFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AbilityCard that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardFindFirstArgs} args - Arguments to find a AbilityCard
     * @example
     * // Get one AbilityCard
     * const abilityCard = await prisma.abilityCard.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AbilityCardFindFirstArgs>(args?: SelectSubset<T, AbilityCardFindFirstArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AbilityCard that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardFindFirstOrThrowArgs} args - Arguments to find a AbilityCard
     * @example
     * // Get one AbilityCard
     * const abilityCard = await prisma.abilityCard.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AbilityCardFindFirstOrThrowArgs>(args?: SelectSubset<T, AbilityCardFindFirstOrThrowArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AbilityCards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AbilityCards
     * const abilityCards = await prisma.abilityCard.findMany()
     * 
     * // Get first 10 AbilityCards
     * const abilityCards = await prisma.abilityCard.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const abilityCardWithIdOnly = await prisma.abilityCard.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AbilityCardFindManyArgs>(args?: SelectSubset<T, AbilityCardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AbilityCard.
     * @param {AbilityCardCreateArgs} args - Arguments to create a AbilityCard.
     * @example
     * // Create one AbilityCard
     * const AbilityCard = await prisma.abilityCard.create({
     *   data: {
     *     // ... data to create a AbilityCard
     *   }
     * })
     * 
     */
    create<T extends AbilityCardCreateArgs>(args: SelectSubset<T, AbilityCardCreateArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AbilityCards.
     * @param {AbilityCardCreateManyArgs} args - Arguments to create many AbilityCards.
     * @example
     * // Create many AbilityCards
     * const abilityCard = await prisma.abilityCard.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AbilityCardCreateManyArgs>(args?: SelectSubset<T, AbilityCardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AbilityCards and returns the data saved in the database.
     * @param {AbilityCardCreateManyAndReturnArgs} args - Arguments to create many AbilityCards.
     * @example
     * // Create many AbilityCards
     * const abilityCard = await prisma.abilityCard.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AbilityCards and only return the `id`
     * const abilityCardWithIdOnly = await prisma.abilityCard.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AbilityCardCreateManyAndReturnArgs>(args?: SelectSubset<T, AbilityCardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AbilityCard.
     * @param {AbilityCardDeleteArgs} args - Arguments to delete one AbilityCard.
     * @example
     * // Delete one AbilityCard
     * const AbilityCard = await prisma.abilityCard.delete({
     *   where: {
     *     // ... filter to delete one AbilityCard
     *   }
     * })
     * 
     */
    delete<T extends AbilityCardDeleteArgs>(args: SelectSubset<T, AbilityCardDeleteArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AbilityCard.
     * @param {AbilityCardUpdateArgs} args - Arguments to update one AbilityCard.
     * @example
     * // Update one AbilityCard
     * const abilityCard = await prisma.abilityCard.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AbilityCardUpdateArgs>(args: SelectSubset<T, AbilityCardUpdateArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AbilityCards.
     * @param {AbilityCardDeleteManyArgs} args - Arguments to filter AbilityCards to delete.
     * @example
     * // Delete a few AbilityCards
     * const { count } = await prisma.abilityCard.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AbilityCardDeleteManyArgs>(args?: SelectSubset<T, AbilityCardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AbilityCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AbilityCards
     * const abilityCard = await prisma.abilityCard.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AbilityCardUpdateManyArgs>(args: SelectSubset<T, AbilityCardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AbilityCards and returns the data updated in the database.
     * @param {AbilityCardUpdateManyAndReturnArgs} args - Arguments to update many AbilityCards.
     * @example
     * // Update many AbilityCards
     * const abilityCard = await prisma.abilityCard.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AbilityCards and only return the `id`
     * const abilityCardWithIdOnly = await prisma.abilityCard.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AbilityCardUpdateManyAndReturnArgs>(args: SelectSubset<T, AbilityCardUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AbilityCard.
     * @param {AbilityCardUpsertArgs} args - Arguments to update or create a AbilityCard.
     * @example
     * // Update or create a AbilityCard
     * const abilityCard = await prisma.abilityCard.upsert({
     *   create: {
     *     // ... data to create a AbilityCard
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AbilityCard we want to update
     *   }
     * })
     */
    upsert<T extends AbilityCardUpsertArgs>(args: SelectSubset<T, AbilityCardUpsertArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AbilityCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardCountArgs} args - Arguments to filter AbilityCards to count.
     * @example
     * // Count the number of AbilityCards
     * const count = await prisma.abilityCard.count({
     *   where: {
     *     // ... the filter for the AbilityCards we want to count
     *   }
     * })
    **/
    count<T extends AbilityCardCountArgs>(
      args?: Subset<T, AbilityCardCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AbilityCardCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AbilityCard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AbilityCardAggregateArgs>(args: Subset<T, AbilityCardAggregateArgs>): Prisma.PrismaPromise<GetAbilityCardAggregateType<T>>

    /**
     * Group by AbilityCard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AbilityCardGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AbilityCardGroupByArgs['orderBy'] }
        : { orderBy?: AbilityCardGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AbilityCardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAbilityCardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AbilityCard model
   */
  readonly fields: AbilityCardFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AbilityCard.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AbilityCardClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    AbilityCardDeck<T extends AbilityCard$AbilityCardDeckArgs<ExtArgs> = {}>(args?: Subset<T, AbilityCard$AbilityCardDeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AbilityCard model
   */
  interface AbilityCardFieldRefs {
    readonly id: FieldRef<"AbilityCard", 'String'>
    readonly nom: FieldRef<"AbilityCard", 'String'>
    readonly description: FieldRef<"AbilityCard", 'String'>
    readonly maxPerDeck: FieldRef<"AbilityCard", 'Int'>
    readonly key: FieldRef<"AbilityCard", 'String'>
    readonly attributs: FieldRef<"AbilityCard", 'Attribut'>
    readonly createdAt: FieldRef<"AbilityCard", 'DateTime'>
    readonly updatedAt: FieldRef<"AbilityCard", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AbilityCard findUnique
   */
  export type AbilityCardFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCard to fetch.
     */
    where: AbilityCardWhereUniqueInput
  }

  /**
   * AbilityCard findUniqueOrThrow
   */
  export type AbilityCardFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCard to fetch.
     */
    where: AbilityCardWhereUniqueInput
  }

  /**
   * AbilityCard findFirst
   */
  export type AbilityCardFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCard to fetch.
     */
    where?: AbilityCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCards to fetch.
     */
    orderBy?: AbilityCardOrderByWithRelationInput | AbilityCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AbilityCards.
     */
    cursor?: AbilityCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AbilityCards.
     */
    distinct?: AbilityCardScalarFieldEnum | AbilityCardScalarFieldEnum[]
  }

  /**
   * AbilityCard findFirstOrThrow
   */
  export type AbilityCardFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCard to fetch.
     */
    where?: AbilityCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCards to fetch.
     */
    orderBy?: AbilityCardOrderByWithRelationInput | AbilityCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AbilityCards.
     */
    cursor?: AbilityCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AbilityCards.
     */
    distinct?: AbilityCardScalarFieldEnum | AbilityCardScalarFieldEnum[]
  }

  /**
   * AbilityCard findMany
   */
  export type AbilityCardFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCards to fetch.
     */
    where?: AbilityCardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCards to fetch.
     */
    orderBy?: AbilityCardOrderByWithRelationInput | AbilityCardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AbilityCards.
     */
    cursor?: AbilityCardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCards.
     */
    skip?: number
    distinct?: AbilityCardScalarFieldEnum | AbilityCardScalarFieldEnum[]
  }

  /**
   * AbilityCard create
   */
  export type AbilityCardCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * The data needed to create a AbilityCard.
     */
    data: XOR<AbilityCardCreateInput, AbilityCardUncheckedCreateInput>
  }

  /**
   * AbilityCard createMany
   */
  export type AbilityCardCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AbilityCards.
     */
    data: AbilityCardCreateManyInput | AbilityCardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AbilityCard createManyAndReturn
   */
  export type AbilityCardCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * The data used to create many AbilityCards.
     */
    data: AbilityCardCreateManyInput | AbilityCardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AbilityCard update
   */
  export type AbilityCardUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * The data needed to update a AbilityCard.
     */
    data: XOR<AbilityCardUpdateInput, AbilityCardUncheckedUpdateInput>
    /**
     * Choose, which AbilityCard to update.
     */
    where: AbilityCardWhereUniqueInput
  }

  /**
   * AbilityCard updateMany
   */
  export type AbilityCardUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AbilityCards.
     */
    data: XOR<AbilityCardUpdateManyMutationInput, AbilityCardUncheckedUpdateManyInput>
    /**
     * Filter which AbilityCards to update
     */
    where?: AbilityCardWhereInput
    /**
     * Limit how many AbilityCards to update.
     */
    limit?: number
  }

  /**
   * AbilityCard updateManyAndReturn
   */
  export type AbilityCardUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * The data used to update AbilityCards.
     */
    data: XOR<AbilityCardUpdateManyMutationInput, AbilityCardUncheckedUpdateManyInput>
    /**
     * Filter which AbilityCards to update
     */
    where?: AbilityCardWhereInput
    /**
     * Limit how many AbilityCards to update.
     */
    limit?: number
  }

  /**
   * AbilityCard upsert
   */
  export type AbilityCardUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * The filter to search for the AbilityCard to update in case it exists.
     */
    where: AbilityCardWhereUniqueInput
    /**
     * In case the AbilityCard found by the `where` argument doesn't exist, create a new AbilityCard with this data.
     */
    create: XOR<AbilityCardCreateInput, AbilityCardUncheckedCreateInput>
    /**
     * In case the AbilityCard was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AbilityCardUpdateInput, AbilityCardUncheckedUpdateInput>
  }

  /**
   * AbilityCard delete
   */
  export type AbilityCardDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
    /**
     * Filter which AbilityCard to delete.
     */
    where: AbilityCardWhereUniqueInput
  }

  /**
   * AbilityCard deleteMany
   */
  export type AbilityCardDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AbilityCards to delete
     */
    where?: AbilityCardWhereInput
    /**
     * Limit how many AbilityCards to delete.
     */
    limit?: number
  }

  /**
   * AbilityCard.AbilityCardDeck
   */
  export type AbilityCard$AbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    where?: AbilityCardDeckWhereInput
    orderBy?: AbilityCardDeckOrderByWithRelationInput | AbilityCardDeckOrderByWithRelationInput[]
    cursor?: AbilityCardDeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AbilityCardDeckScalarFieldEnum | AbilityCardDeckScalarFieldEnum[]
  }

  /**
   * AbilityCard without action
   */
  export type AbilityCardDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCard
     */
    select?: AbilityCardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCard
     */
    omit?: AbilityCardOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardInclude<ExtArgs> | null
  }


  /**
   * Model ExclusivesAbilityCards
   */

  export type AggregateExclusivesAbilityCards = {
    _count: ExclusivesAbilityCardsCountAggregateOutputType | null
    _avg: ExclusivesAbilityCardsAvgAggregateOutputType | null
    _sum: ExclusivesAbilityCardsSumAggregateOutputType | null
    _min: ExclusivesAbilityCardsMinAggregateOutputType | null
    _max: ExclusivesAbilityCardsMaxAggregateOutputType | null
  }

  export type ExclusivesAbilityCardsAvgAggregateOutputType = {
    maxPerDeck: number | null
  }

  export type ExclusivesAbilityCardsSumAggregateOutputType = {
    maxPerDeck: number | null
  }

  export type ExclusivesAbilityCardsMinAggregateOutputType = {
    id: string | null
    nom: string | null
    description: string | null
    maxPerDeck: number | null
    key: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ExclusivesAbilityCardsMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    description: string | null
    maxPerDeck: number | null
    key: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ExclusivesAbilityCardsCountAggregateOutputType = {
    id: number
    nom: number
    description: number
    maxPerDeck: number
    key: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ExclusivesAbilityCardsAvgAggregateInputType = {
    maxPerDeck?: true
  }

  export type ExclusivesAbilityCardsSumAggregateInputType = {
    maxPerDeck?: true
  }

  export type ExclusivesAbilityCardsMinAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ExclusivesAbilityCardsMaxAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ExclusivesAbilityCardsCountAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ExclusivesAbilityCardsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExclusivesAbilityCards to aggregate.
     */
    where?: ExclusivesAbilityCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusivesAbilityCards to fetch.
     */
    orderBy?: ExclusivesAbilityCardsOrderByWithRelationInput | ExclusivesAbilityCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExclusivesAbilityCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusivesAbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusivesAbilityCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExclusivesAbilityCards
    **/
    _count?: true | ExclusivesAbilityCardsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExclusivesAbilityCardsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExclusivesAbilityCardsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExclusivesAbilityCardsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExclusivesAbilityCardsMaxAggregateInputType
  }

  export type GetExclusivesAbilityCardsAggregateType<T extends ExclusivesAbilityCardsAggregateArgs> = {
        [P in keyof T & keyof AggregateExclusivesAbilityCards]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExclusivesAbilityCards[P]>
      : GetScalarType<T[P], AggregateExclusivesAbilityCards[P]>
  }




  export type ExclusivesAbilityCardsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExclusivesAbilityCardsWhereInput
    orderBy?: ExclusivesAbilityCardsOrderByWithAggregationInput | ExclusivesAbilityCardsOrderByWithAggregationInput[]
    by: ExclusivesAbilityCardsScalarFieldEnum[] | ExclusivesAbilityCardsScalarFieldEnum
    having?: ExclusivesAbilityCardsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExclusivesAbilityCardsCountAggregateInputType | true
    _avg?: ExclusivesAbilityCardsAvgAggregateInputType
    _sum?: ExclusivesAbilityCardsSumAggregateInputType
    _min?: ExclusivesAbilityCardsMinAggregateInputType
    _max?: ExclusivesAbilityCardsMaxAggregateInputType
  }

  export type ExclusivesAbilityCardsGroupByOutputType = {
    id: string
    nom: string
    description: string
    maxPerDeck: number
    key: string
    createdAt: Date
    updatedAt: Date
    _count: ExclusivesAbilityCardsCountAggregateOutputType | null
    _avg: ExclusivesAbilityCardsAvgAggregateOutputType | null
    _sum: ExclusivesAbilityCardsSumAggregateOutputType | null
    _min: ExclusivesAbilityCardsMinAggregateOutputType | null
    _max: ExclusivesAbilityCardsMaxAggregateOutputType | null
  }

  type GetExclusivesAbilityCardsGroupByPayload<T extends ExclusivesAbilityCardsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExclusivesAbilityCardsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExclusivesAbilityCardsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExclusivesAbilityCardsGroupByOutputType[P]>
            : GetScalarType<T[P], ExclusivesAbilityCardsGroupByOutputType[P]>
        }
      >
    >


  export type ExclusivesAbilityCardsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bakugan?: boolean | ExclusivesAbilityCards$bakuganArgs<ExtArgs>
    ExclusiveAbilityCardDeck?: boolean | ExclusivesAbilityCards$ExclusiveAbilityCardDeckArgs<ExtArgs>
    _count?: boolean | ExclusivesAbilityCardsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exclusivesAbilityCards"]>

  export type ExclusivesAbilityCardsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["exclusivesAbilityCards"]>

  export type ExclusivesAbilityCardsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["exclusivesAbilityCards"]>

  export type ExclusivesAbilityCardsSelectScalar = {
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ExclusivesAbilityCardsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "description" | "maxPerDeck" | "key" | "createdAt" | "updatedAt", ExtArgs["result"]["exclusivesAbilityCards"]>
  export type ExclusivesAbilityCardsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bakugan?: boolean | ExclusivesAbilityCards$bakuganArgs<ExtArgs>
    ExclusiveAbilityCardDeck?: boolean | ExclusivesAbilityCards$ExclusiveAbilityCardDeckArgs<ExtArgs>
    _count?: boolean | ExclusivesAbilityCardsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ExclusivesAbilityCardsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ExclusivesAbilityCardsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ExclusivesAbilityCardsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExclusivesAbilityCards"
    objects: {
      bakugan: Prisma.$BakuganPayload<ExtArgs>[]
      ExclusiveAbilityCardDeck: Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      description: string
      maxPerDeck: number
      key: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["exclusivesAbilityCards"]>
    composites: {}
  }

  type ExclusivesAbilityCardsGetPayload<S extends boolean | null | undefined | ExclusivesAbilityCardsDefaultArgs> = $Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload, S>

  type ExclusivesAbilityCardsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExclusivesAbilityCardsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExclusivesAbilityCardsCountAggregateInputType | true
    }

  export interface ExclusivesAbilityCardsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExclusivesAbilityCards'], meta: { name: 'ExclusivesAbilityCards' } }
    /**
     * Find zero or one ExclusivesAbilityCards that matches the filter.
     * @param {ExclusivesAbilityCardsFindUniqueArgs} args - Arguments to find a ExclusivesAbilityCards
     * @example
     * // Get one ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExclusivesAbilityCardsFindUniqueArgs>(args: SelectSubset<T, ExclusivesAbilityCardsFindUniqueArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExclusivesAbilityCards that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExclusivesAbilityCardsFindUniqueOrThrowArgs} args - Arguments to find a ExclusivesAbilityCards
     * @example
     * // Get one ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExclusivesAbilityCardsFindUniqueOrThrowArgs>(args: SelectSubset<T, ExclusivesAbilityCardsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExclusivesAbilityCards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusivesAbilityCardsFindFirstArgs} args - Arguments to find a ExclusivesAbilityCards
     * @example
     * // Get one ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExclusivesAbilityCardsFindFirstArgs>(args?: SelectSubset<T, ExclusivesAbilityCardsFindFirstArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExclusivesAbilityCards that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusivesAbilityCardsFindFirstOrThrowArgs} args - Arguments to find a ExclusivesAbilityCards
     * @example
     * // Get one ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExclusivesAbilityCardsFindFirstOrThrowArgs>(args?: SelectSubset<T, ExclusivesAbilityCardsFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExclusivesAbilityCards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusivesAbilityCardsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.findMany()
     * 
     * // Get first 10 ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const exclusivesAbilityCardsWithIdOnly = await prisma.exclusivesAbilityCards.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExclusivesAbilityCardsFindManyArgs>(args?: SelectSubset<T, ExclusivesAbilityCardsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExclusivesAbilityCards.
     * @param {ExclusivesAbilityCardsCreateArgs} args - Arguments to create a ExclusivesAbilityCards.
     * @example
     * // Create one ExclusivesAbilityCards
     * const ExclusivesAbilityCards = await prisma.exclusivesAbilityCards.create({
     *   data: {
     *     // ... data to create a ExclusivesAbilityCards
     *   }
     * })
     * 
     */
    create<T extends ExclusivesAbilityCardsCreateArgs>(args: SelectSubset<T, ExclusivesAbilityCardsCreateArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExclusivesAbilityCards.
     * @param {ExclusivesAbilityCardsCreateManyArgs} args - Arguments to create many ExclusivesAbilityCards.
     * @example
     * // Create many ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExclusivesAbilityCardsCreateManyArgs>(args?: SelectSubset<T, ExclusivesAbilityCardsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExclusivesAbilityCards and returns the data saved in the database.
     * @param {ExclusivesAbilityCardsCreateManyAndReturnArgs} args - Arguments to create many ExclusivesAbilityCards.
     * @example
     * // Create many ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExclusivesAbilityCards and only return the `id`
     * const exclusivesAbilityCardsWithIdOnly = await prisma.exclusivesAbilityCards.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExclusivesAbilityCardsCreateManyAndReturnArgs>(args?: SelectSubset<T, ExclusivesAbilityCardsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExclusivesAbilityCards.
     * @param {ExclusivesAbilityCardsDeleteArgs} args - Arguments to delete one ExclusivesAbilityCards.
     * @example
     * // Delete one ExclusivesAbilityCards
     * const ExclusivesAbilityCards = await prisma.exclusivesAbilityCards.delete({
     *   where: {
     *     // ... filter to delete one ExclusivesAbilityCards
     *   }
     * })
     * 
     */
    delete<T extends ExclusivesAbilityCardsDeleteArgs>(args: SelectSubset<T, ExclusivesAbilityCardsDeleteArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExclusivesAbilityCards.
     * @param {ExclusivesAbilityCardsUpdateArgs} args - Arguments to update one ExclusivesAbilityCards.
     * @example
     * // Update one ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExclusivesAbilityCardsUpdateArgs>(args: SelectSubset<T, ExclusivesAbilityCardsUpdateArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExclusivesAbilityCards.
     * @param {ExclusivesAbilityCardsDeleteManyArgs} args - Arguments to filter ExclusivesAbilityCards to delete.
     * @example
     * // Delete a few ExclusivesAbilityCards
     * const { count } = await prisma.exclusivesAbilityCards.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExclusivesAbilityCardsDeleteManyArgs>(args?: SelectSubset<T, ExclusivesAbilityCardsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExclusivesAbilityCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusivesAbilityCardsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExclusivesAbilityCardsUpdateManyArgs>(args: SelectSubset<T, ExclusivesAbilityCardsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExclusivesAbilityCards and returns the data updated in the database.
     * @param {ExclusivesAbilityCardsUpdateManyAndReturnArgs} args - Arguments to update many ExclusivesAbilityCards.
     * @example
     * // Update many ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExclusivesAbilityCards and only return the `id`
     * const exclusivesAbilityCardsWithIdOnly = await prisma.exclusivesAbilityCards.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExclusivesAbilityCardsUpdateManyAndReturnArgs>(args: SelectSubset<T, ExclusivesAbilityCardsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExclusivesAbilityCards.
     * @param {ExclusivesAbilityCardsUpsertArgs} args - Arguments to update or create a ExclusivesAbilityCards.
     * @example
     * // Update or create a ExclusivesAbilityCards
     * const exclusivesAbilityCards = await prisma.exclusivesAbilityCards.upsert({
     *   create: {
     *     // ... data to create a ExclusivesAbilityCards
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExclusivesAbilityCards we want to update
     *   }
     * })
     */
    upsert<T extends ExclusivesAbilityCardsUpsertArgs>(args: SelectSubset<T, ExclusivesAbilityCardsUpsertArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExclusivesAbilityCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusivesAbilityCardsCountArgs} args - Arguments to filter ExclusivesAbilityCards to count.
     * @example
     * // Count the number of ExclusivesAbilityCards
     * const count = await prisma.exclusivesAbilityCards.count({
     *   where: {
     *     // ... the filter for the ExclusivesAbilityCards we want to count
     *   }
     * })
    **/
    count<T extends ExclusivesAbilityCardsCountArgs>(
      args?: Subset<T, ExclusivesAbilityCardsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExclusivesAbilityCardsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExclusivesAbilityCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusivesAbilityCardsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExclusivesAbilityCardsAggregateArgs>(args: Subset<T, ExclusivesAbilityCardsAggregateArgs>): Prisma.PrismaPromise<GetExclusivesAbilityCardsAggregateType<T>>

    /**
     * Group by ExclusivesAbilityCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusivesAbilityCardsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExclusivesAbilityCardsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExclusivesAbilityCardsGroupByArgs['orderBy'] }
        : { orderBy?: ExclusivesAbilityCardsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExclusivesAbilityCardsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExclusivesAbilityCardsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExclusivesAbilityCards model
   */
  readonly fields: ExclusivesAbilityCardsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExclusivesAbilityCards.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExclusivesAbilityCardsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    bakugan<T extends ExclusivesAbilityCards$bakuganArgs<ExtArgs> = {}>(args?: Subset<T, ExclusivesAbilityCards$bakuganArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ExclusiveAbilityCardDeck<T extends ExclusivesAbilityCards$ExclusiveAbilityCardDeckArgs<ExtArgs> = {}>(args?: Subset<T, ExclusivesAbilityCards$ExclusiveAbilityCardDeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExclusivesAbilityCards model
   */
  interface ExclusivesAbilityCardsFieldRefs {
    readonly id: FieldRef<"ExclusivesAbilityCards", 'String'>
    readonly nom: FieldRef<"ExclusivesAbilityCards", 'String'>
    readonly description: FieldRef<"ExclusivesAbilityCards", 'String'>
    readonly maxPerDeck: FieldRef<"ExclusivesAbilityCards", 'Int'>
    readonly key: FieldRef<"ExclusivesAbilityCards", 'String'>
    readonly createdAt: FieldRef<"ExclusivesAbilityCards", 'DateTime'>
    readonly updatedAt: FieldRef<"ExclusivesAbilityCards", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ExclusivesAbilityCards findUnique
   */
  export type ExclusivesAbilityCardsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * Filter, which ExclusivesAbilityCards to fetch.
     */
    where: ExclusivesAbilityCardsWhereUniqueInput
  }

  /**
   * ExclusivesAbilityCards findUniqueOrThrow
   */
  export type ExclusivesAbilityCardsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * Filter, which ExclusivesAbilityCards to fetch.
     */
    where: ExclusivesAbilityCardsWhereUniqueInput
  }

  /**
   * ExclusivesAbilityCards findFirst
   */
  export type ExclusivesAbilityCardsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * Filter, which ExclusivesAbilityCards to fetch.
     */
    where?: ExclusivesAbilityCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusivesAbilityCards to fetch.
     */
    orderBy?: ExclusivesAbilityCardsOrderByWithRelationInput | ExclusivesAbilityCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExclusivesAbilityCards.
     */
    cursor?: ExclusivesAbilityCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusivesAbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusivesAbilityCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExclusivesAbilityCards.
     */
    distinct?: ExclusivesAbilityCardsScalarFieldEnum | ExclusivesAbilityCardsScalarFieldEnum[]
  }

  /**
   * ExclusivesAbilityCards findFirstOrThrow
   */
  export type ExclusivesAbilityCardsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * Filter, which ExclusivesAbilityCards to fetch.
     */
    where?: ExclusivesAbilityCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusivesAbilityCards to fetch.
     */
    orderBy?: ExclusivesAbilityCardsOrderByWithRelationInput | ExclusivesAbilityCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExclusivesAbilityCards.
     */
    cursor?: ExclusivesAbilityCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusivesAbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusivesAbilityCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExclusivesAbilityCards.
     */
    distinct?: ExclusivesAbilityCardsScalarFieldEnum | ExclusivesAbilityCardsScalarFieldEnum[]
  }

  /**
   * ExclusivesAbilityCards findMany
   */
  export type ExclusivesAbilityCardsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * Filter, which ExclusivesAbilityCards to fetch.
     */
    where?: ExclusivesAbilityCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusivesAbilityCards to fetch.
     */
    orderBy?: ExclusivesAbilityCardsOrderByWithRelationInput | ExclusivesAbilityCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExclusivesAbilityCards.
     */
    cursor?: ExclusivesAbilityCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusivesAbilityCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusivesAbilityCards.
     */
    skip?: number
    distinct?: ExclusivesAbilityCardsScalarFieldEnum | ExclusivesAbilityCardsScalarFieldEnum[]
  }

  /**
   * ExclusivesAbilityCards create
   */
  export type ExclusivesAbilityCardsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * The data needed to create a ExclusivesAbilityCards.
     */
    data: XOR<ExclusivesAbilityCardsCreateInput, ExclusivesAbilityCardsUncheckedCreateInput>
  }

  /**
   * ExclusivesAbilityCards createMany
   */
  export type ExclusivesAbilityCardsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExclusivesAbilityCards.
     */
    data: ExclusivesAbilityCardsCreateManyInput | ExclusivesAbilityCardsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExclusivesAbilityCards createManyAndReturn
   */
  export type ExclusivesAbilityCardsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * The data used to create many ExclusivesAbilityCards.
     */
    data: ExclusivesAbilityCardsCreateManyInput | ExclusivesAbilityCardsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExclusivesAbilityCards update
   */
  export type ExclusivesAbilityCardsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * The data needed to update a ExclusivesAbilityCards.
     */
    data: XOR<ExclusivesAbilityCardsUpdateInput, ExclusivesAbilityCardsUncheckedUpdateInput>
    /**
     * Choose, which ExclusivesAbilityCards to update.
     */
    where: ExclusivesAbilityCardsWhereUniqueInput
  }

  /**
   * ExclusivesAbilityCards updateMany
   */
  export type ExclusivesAbilityCardsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExclusivesAbilityCards.
     */
    data: XOR<ExclusivesAbilityCardsUpdateManyMutationInput, ExclusivesAbilityCardsUncheckedUpdateManyInput>
    /**
     * Filter which ExclusivesAbilityCards to update
     */
    where?: ExclusivesAbilityCardsWhereInput
    /**
     * Limit how many ExclusivesAbilityCards to update.
     */
    limit?: number
  }

  /**
   * ExclusivesAbilityCards updateManyAndReturn
   */
  export type ExclusivesAbilityCardsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * The data used to update ExclusivesAbilityCards.
     */
    data: XOR<ExclusivesAbilityCardsUpdateManyMutationInput, ExclusivesAbilityCardsUncheckedUpdateManyInput>
    /**
     * Filter which ExclusivesAbilityCards to update
     */
    where?: ExclusivesAbilityCardsWhereInput
    /**
     * Limit how many ExclusivesAbilityCards to update.
     */
    limit?: number
  }

  /**
   * ExclusivesAbilityCards upsert
   */
  export type ExclusivesAbilityCardsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * The filter to search for the ExclusivesAbilityCards to update in case it exists.
     */
    where: ExclusivesAbilityCardsWhereUniqueInput
    /**
     * In case the ExclusivesAbilityCards found by the `where` argument doesn't exist, create a new ExclusivesAbilityCards with this data.
     */
    create: XOR<ExclusivesAbilityCardsCreateInput, ExclusivesAbilityCardsUncheckedCreateInput>
    /**
     * In case the ExclusivesAbilityCards was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExclusivesAbilityCardsUpdateInput, ExclusivesAbilityCardsUncheckedUpdateInput>
  }

  /**
   * ExclusivesAbilityCards delete
   */
  export type ExclusivesAbilityCardsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
    /**
     * Filter which ExclusivesAbilityCards to delete.
     */
    where: ExclusivesAbilityCardsWhereUniqueInput
  }

  /**
   * ExclusivesAbilityCards deleteMany
   */
  export type ExclusivesAbilityCardsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExclusivesAbilityCards to delete
     */
    where?: ExclusivesAbilityCardsWhereInput
    /**
     * Limit how many ExclusivesAbilityCards to delete.
     */
    limit?: number
  }

  /**
   * ExclusivesAbilityCards.bakugan
   */
  export type ExclusivesAbilityCards$bakuganArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    where?: BakuganWhereInput
    orderBy?: BakuganOrderByWithRelationInput | BakuganOrderByWithRelationInput[]
    cursor?: BakuganWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BakuganScalarFieldEnum | BakuganScalarFieldEnum[]
  }

  /**
   * ExclusivesAbilityCards.ExclusiveAbilityCardDeck
   */
  export type ExclusivesAbilityCards$ExclusiveAbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    where?: ExclusiveAbilityCardDeckWhereInput
    orderBy?: ExclusiveAbilityCardDeckOrderByWithRelationInput | ExclusiveAbilityCardDeckOrderByWithRelationInput[]
    cursor?: ExclusiveAbilityCardDeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExclusiveAbilityCardDeckScalarFieldEnum | ExclusiveAbilityCardDeckScalarFieldEnum[]
  }

  /**
   * ExclusivesAbilityCards without action
   */
  export type ExclusivesAbilityCardsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusivesAbilityCards
     */
    select?: ExclusivesAbilityCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusivesAbilityCards
     */
    omit?: ExclusivesAbilityCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusivesAbilityCardsInclude<ExtArgs> | null
  }


  /**
   * Model GateCards
   */

  export type AggregateGateCards = {
    _count: GateCardsCountAggregateOutputType | null
    _avg: GateCardsAvgAggregateOutputType | null
    _sum: GateCardsSumAggregateOutputType | null
    _min: GateCardsMinAggregateOutputType | null
    _max: GateCardsMaxAggregateOutputType | null
  }

  export type GateCardsAvgAggregateOutputType = {
    maxPerDeck: number | null
  }

  export type GateCardsSumAggregateOutputType = {
    maxPerDeck: number | null
  }

  export type GateCardsMinAggregateOutputType = {
    id: string | null
    nom: string | null
    description: string | null
    maxPerDeck: number | null
    key: string | null
    deckId: string | null
  }

  export type GateCardsMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    description: string | null
    maxPerDeck: number | null
    key: string | null
    deckId: string | null
  }

  export type GateCardsCountAggregateOutputType = {
    id: number
    nom: number
    description: number
    maxPerDeck: number
    key: number
    deckId: number
    _all: number
  }


  export type GateCardsAvgAggregateInputType = {
    maxPerDeck?: true
  }

  export type GateCardsSumAggregateInputType = {
    maxPerDeck?: true
  }

  export type GateCardsMinAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    deckId?: true
  }

  export type GateCardsMaxAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    deckId?: true
  }

  export type GateCardsCountAggregateInputType = {
    id?: true
    nom?: true
    description?: true
    maxPerDeck?: true
    key?: true
    deckId?: true
    _all?: true
  }

  export type GateCardsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GateCards to aggregate.
     */
    where?: GateCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCards to fetch.
     */
    orderBy?: GateCardsOrderByWithRelationInput | GateCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GateCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GateCards
    **/
    _count?: true | GateCardsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GateCardsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GateCardsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GateCardsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GateCardsMaxAggregateInputType
  }

  export type GetGateCardsAggregateType<T extends GateCardsAggregateArgs> = {
        [P in keyof T & keyof AggregateGateCards]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGateCards[P]>
      : GetScalarType<T[P], AggregateGateCards[P]>
  }




  export type GateCardsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GateCardsWhereInput
    orderBy?: GateCardsOrderByWithAggregationInput | GateCardsOrderByWithAggregationInput[]
    by: GateCardsScalarFieldEnum[] | GateCardsScalarFieldEnum
    having?: GateCardsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GateCardsCountAggregateInputType | true
    _avg?: GateCardsAvgAggregateInputType
    _sum?: GateCardsSumAggregateInputType
    _min?: GateCardsMinAggregateInputType
    _max?: GateCardsMaxAggregateInputType
  }

  export type GateCardsGroupByOutputType = {
    id: string
    nom: string
    description: string
    maxPerDeck: number
    key: string
    deckId: string | null
    _count: GateCardsCountAggregateOutputType | null
    _avg: GateCardsAvgAggregateOutputType | null
    _sum: GateCardsSumAggregateOutputType | null
    _min: GateCardsMinAggregateOutputType | null
    _max: GateCardsMaxAggregateOutputType | null
  }

  type GetGateCardsGroupByPayload<T extends GateCardsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GateCardsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GateCardsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GateCardsGroupByOutputType[P]>
            : GetScalarType<T[P], GateCardsGroupByOutputType[P]>
        }
      >
    >


  export type GateCardsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    deckId?: boolean
    GateCardDeck?: boolean | GateCards$GateCardDeckArgs<ExtArgs>
    _count?: boolean | GateCardsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gateCards"]>

  export type GateCardsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    deckId?: boolean
  }, ExtArgs["result"]["gateCards"]>

  export type GateCardsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    deckId?: boolean
  }, ExtArgs["result"]["gateCards"]>

  export type GateCardsSelectScalar = {
    id?: boolean
    nom?: boolean
    description?: boolean
    maxPerDeck?: boolean
    key?: boolean
    deckId?: boolean
  }

  export type GateCardsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "description" | "maxPerDeck" | "key" | "deckId", ExtArgs["result"]["gateCards"]>
  export type GateCardsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    GateCardDeck?: boolean | GateCards$GateCardDeckArgs<ExtArgs>
    _count?: boolean | GateCardsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GateCardsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GateCardsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GateCardsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GateCards"
    objects: {
      GateCardDeck: Prisma.$GateCardDeckPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      description: string
      maxPerDeck: number
      key: string
      deckId: string | null
    }, ExtArgs["result"]["gateCards"]>
    composites: {}
  }

  type GateCardsGetPayload<S extends boolean | null | undefined | GateCardsDefaultArgs> = $Result.GetResult<Prisma.$GateCardsPayload, S>

  type GateCardsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GateCardsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GateCardsCountAggregateInputType | true
    }

  export interface GateCardsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GateCards'], meta: { name: 'GateCards' } }
    /**
     * Find zero or one GateCards that matches the filter.
     * @param {GateCardsFindUniqueArgs} args - Arguments to find a GateCards
     * @example
     * // Get one GateCards
     * const gateCards = await prisma.gateCards.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GateCardsFindUniqueArgs>(args: SelectSubset<T, GateCardsFindUniqueArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GateCards that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GateCardsFindUniqueOrThrowArgs} args - Arguments to find a GateCards
     * @example
     * // Get one GateCards
     * const gateCards = await prisma.gateCards.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GateCardsFindUniqueOrThrowArgs>(args: SelectSubset<T, GateCardsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GateCards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardsFindFirstArgs} args - Arguments to find a GateCards
     * @example
     * // Get one GateCards
     * const gateCards = await prisma.gateCards.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GateCardsFindFirstArgs>(args?: SelectSubset<T, GateCardsFindFirstArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GateCards that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardsFindFirstOrThrowArgs} args - Arguments to find a GateCards
     * @example
     * // Get one GateCards
     * const gateCards = await prisma.gateCards.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GateCardsFindFirstOrThrowArgs>(args?: SelectSubset<T, GateCardsFindFirstOrThrowArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GateCards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GateCards
     * const gateCards = await prisma.gateCards.findMany()
     * 
     * // Get first 10 GateCards
     * const gateCards = await prisma.gateCards.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gateCardsWithIdOnly = await prisma.gateCards.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GateCardsFindManyArgs>(args?: SelectSubset<T, GateCardsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GateCards.
     * @param {GateCardsCreateArgs} args - Arguments to create a GateCards.
     * @example
     * // Create one GateCards
     * const GateCards = await prisma.gateCards.create({
     *   data: {
     *     // ... data to create a GateCards
     *   }
     * })
     * 
     */
    create<T extends GateCardsCreateArgs>(args: SelectSubset<T, GateCardsCreateArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GateCards.
     * @param {GateCardsCreateManyArgs} args - Arguments to create many GateCards.
     * @example
     * // Create many GateCards
     * const gateCards = await prisma.gateCards.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GateCardsCreateManyArgs>(args?: SelectSubset<T, GateCardsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GateCards and returns the data saved in the database.
     * @param {GateCardsCreateManyAndReturnArgs} args - Arguments to create many GateCards.
     * @example
     * // Create many GateCards
     * const gateCards = await prisma.gateCards.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GateCards and only return the `id`
     * const gateCardsWithIdOnly = await prisma.gateCards.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GateCardsCreateManyAndReturnArgs>(args?: SelectSubset<T, GateCardsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GateCards.
     * @param {GateCardsDeleteArgs} args - Arguments to delete one GateCards.
     * @example
     * // Delete one GateCards
     * const GateCards = await prisma.gateCards.delete({
     *   where: {
     *     // ... filter to delete one GateCards
     *   }
     * })
     * 
     */
    delete<T extends GateCardsDeleteArgs>(args: SelectSubset<T, GateCardsDeleteArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GateCards.
     * @param {GateCardsUpdateArgs} args - Arguments to update one GateCards.
     * @example
     * // Update one GateCards
     * const gateCards = await prisma.gateCards.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GateCardsUpdateArgs>(args: SelectSubset<T, GateCardsUpdateArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GateCards.
     * @param {GateCardsDeleteManyArgs} args - Arguments to filter GateCards to delete.
     * @example
     * // Delete a few GateCards
     * const { count } = await prisma.gateCards.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GateCardsDeleteManyArgs>(args?: SelectSubset<T, GateCardsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GateCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GateCards
     * const gateCards = await prisma.gateCards.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GateCardsUpdateManyArgs>(args: SelectSubset<T, GateCardsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GateCards and returns the data updated in the database.
     * @param {GateCardsUpdateManyAndReturnArgs} args - Arguments to update many GateCards.
     * @example
     * // Update many GateCards
     * const gateCards = await prisma.gateCards.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GateCards and only return the `id`
     * const gateCardsWithIdOnly = await prisma.gateCards.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GateCardsUpdateManyAndReturnArgs>(args: SelectSubset<T, GateCardsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GateCards.
     * @param {GateCardsUpsertArgs} args - Arguments to update or create a GateCards.
     * @example
     * // Update or create a GateCards
     * const gateCards = await prisma.gateCards.upsert({
     *   create: {
     *     // ... data to create a GateCards
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GateCards we want to update
     *   }
     * })
     */
    upsert<T extends GateCardsUpsertArgs>(args: SelectSubset<T, GateCardsUpsertArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GateCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardsCountArgs} args - Arguments to filter GateCards to count.
     * @example
     * // Count the number of GateCards
     * const count = await prisma.gateCards.count({
     *   where: {
     *     // ... the filter for the GateCards we want to count
     *   }
     * })
    **/
    count<T extends GateCardsCountArgs>(
      args?: Subset<T, GateCardsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GateCardsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GateCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GateCardsAggregateArgs>(args: Subset<T, GateCardsAggregateArgs>): Prisma.PrismaPromise<GetGateCardsAggregateType<T>>

    /**
     * Group by GateCards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GateCardsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GateCardsGroupByArgs['orderBy'] }
        : { orderBy?: GateCardsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GateCardsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGateCardsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GateCards model
   */
  readonly fields: GateCardsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GateCards.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GateCardsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    GateCardDeck<T extends GateCards$GateCardDeckArgs<ExtArgs> = {}>(args?: Subset<T, GateCards$GateCardDeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GateCards model
   */
  interface GateCardsFieldRefs {
    readonly id: FieldRef<"GateCards", 'String'>
    readonly nom: FieldRef<"GateCards", 'String'>
    readonly description: FieldRef<"GateCards", 'String'>
    readonly maxPerDeck: FieldRef<"GateCards", 'Int'>
    readonly key: FieldRef<"GateCards", 'String'>
    readonly deckId: FieldRef<"GateCards", 'String'>
  }
    

  // Custom InputTypes
  /**
   * GateCards findUnique
   */
  export type GateCardsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * Filter, which GateCards to fetch.
     */
    where: GateCardsWhereUniqueInput
  }

  /**
   * GateCards findUniqueOrThrow
   */
  export type GateCardsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * Filter, which GateCards to fetch.
     */
    where: GateCardsWhereUniqueInput
  }

  /**
   * GateCards findFirst
   */
  export type GateCardsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * Filter, which GateCards to fetch.
     */
    where?: GateCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCards to fetch.
     */
    orderBy?: GateCardsOrderByWithRelationInput | GateCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GateCards.
     */
    cursor?: GateCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GateCards.
     */
    distinct?: GateCardsScalarFieldEnum | GateCardsScalarFieldEnum[]
  }

  /**
   * GateCards findFirstOrThrow
   */
  export type GateCardsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * Filter, which GateCards to fetch.
     */
    where?: GateCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCards to fetch.
     */
    orderBy?: GateCardsOrderByWithRelationInput | GateCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GateCards.
     */
    cursor?: GateCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GateCards.
     */
    distinct?: GateCardsScalarFieldEnum | GateCardsScalarFieldEnum[]
  }

  /**
   * GateCards findMany
   */
  export type GateCardsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * Filter, which GateCards to fetch.
     */
    where?: GateCardsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCards to fetch.
     */
    orderBy?: GateCardsOrderByWithRelationInput | GateCardsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GateCards.
     */
    cursor?: GateCardsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCards.
     */
    skip?: number
    distinct?: GateCardsScalarFieldEnum | GateCardsScalarFieldEnum[]
  }

  /**
   * GateCards create
   */
  export type GateCardsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * The data needed to create a GateCards.
     */
    data: XOR<GateCardsCreateInput, GateCardsUncheckedCreateInput>
  }

  /**
   * GateCards createMany
   */
  export type GateCardsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GateCards.
     */
    data: GateCardsCreateManyInput | GateCardsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GateCards createManyAndReturn
   */
  export type GateCardsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * The data used to create many GateCards.
     */
    data: GateCardsCreateManyInput | GateCardsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GateCards update
   */
  export type GateCardsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * The data needed to update a GateCards.
     */
    data: XOR<GateCardsUpdateInput, GateCardsUncheckedUpdateInput>
    /**
     * Choose, which GateCards to update.
     */
    where: GateCardsWhereUniqueInput
  }

  /**
   * GateCards updateMany
   */
  export type GateCardsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GateCards.
     */
    data: XOR<GateCardsUpdateManyMutationInput, GateCardsUncheckedUpdateManyInput>
    /**
     * Filter which GateCards to update
     */
    where?: GateCardsWhereInput
    /**
     * Limit how many GateCards to update.
     */
    limit?: number
  }

  /**
   * GateCards updateManyAndReturn
   */
  export type GateCardsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * The data used to update GateCards.
     */
    data: XOR<GateCardsUpdateManyMutationInput, GateCardsUncheckedUpdateManyInput>
    /**
     * Filter which GateCards to update
     */
    where?: GateCardsWhereInput
    /**
     * Limit how many GateCards to update.
     */
    limit?: number
  }

  /**
   * GateCards upsert
   */
  export type GateCardsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * The filter to search for the GateCards to update in case it exists.
     */
    where: GateCardsWhereUniqueInput
    /**
     * In case the GateCards found by the `where` argument doesn't exist, create a new GateCards with this data.
     */
    create: XOR<GateCardsCreateInput, GateCardsUncheckedCreateInput>
    /**
     * In case the GateCards was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GateCardsUpdateInput, GateCardsUncheckedUpdateInput>
  }

  /**
   * GateCards delete
   */
  export type GateCardsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
    /**
     * Filter which GateCards to delete.
     */
    where: GateCardsWhereUniqueInput
  }

  /**
   * GateCards deleteMany
   */
  export type GateCardsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GateCards to delete
     */
    where?: GateCardsWhereInput
    /**
     * Limit how many GateCards to delete.
     */
    limit?: number
  }

  /**
   * GateCards.GateCardDeck
   */
  export type GateCards$GateCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    where?: GateCardDeckWhereInput
    orderBy?: GateCardDeckOrderByWithRelationInput | GateCardDeckOrderByWithRelationInput[]
    cursor?: GateCardDeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GateCardDeckScalarFieldEnum | GateCardDeckScalarFieldEnum[]
  }

  /**
   * GateCards without action
   */
  export type GateCardsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCards
     */
    select?: GateCardsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCards
     */
    omit?: GateCardsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardsInclude<ExtArgs> | null
  }


  /**
   * Model Deck
   */

  export type AggregateDeck = {
    _count: DeckCountAggregateOutputType | null
    _min: DeckMinAggregateOutputType | null
    _max: DeckMaxAggregateOutputType | null
  }

  export type DeckMinAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
    roomId: string | null
  }

  export type DeckMaxAggregateOutputType = {
    id: string | null
    name: string | null
    userId: string | null
    createdAt: Date | null
    updatedAt: Date | null
    roomId: string | null
  }

  export type DeckCountAggregateOutputType = {
    id: number
    name: number
    userId: number
    createdAt: number
    updatedAt: number
    roomId: number
    _all: number
  }


  export type DeckMinAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    roomId?: true
  }

  export type DeckMaxAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    roomId?: true
  }

  export type DeckCountAggregateInputType = {
    id?: true
    name?: true
    userId?: true
    createdAt?: true
    updatedAt?: true
    roomId?: true
    _all?: true
  }

  export type DeckAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Deck to aggregate.
     */
    where?: DeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Decks to fetch.
     */
    orderBy?: DeckOrderByWithRelationInput | DeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Decks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Decks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Decks
    **/
    _count?: true | DeckCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DeckMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DeckMaxAggregateInputType
  }

  export type GetDeckAggregateType<T extends DeckAggregateArgs> = {
        [P in keyof T & keyof AggregateDeck]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDeck[P]>
      : GetScalarType<T[P], AggregateDeck[P]>
  }




  export type DeckGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DeckWhereInput
    orderBy?: DeckOrderByWithAggregationInput | DeckOrderByWithAggregationInput[]
    by: DeckScalarFieldEnum[] | DeckScalarFieldEnum
    having?: DeckScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DeckCountAggregateInputType | true
    _min?: DeckMinAggregateInputType
    _max?: DeckMaxAggregateInputType
  }

  export type DeckGroupByOutputType = {
    id: string
    name: string
    userId: string
    createdAt: Date
    updatedAt: Date
    roomId: string | null
    _count: DeckCountAggregateOutputType | null
    _min: DeckMinAggregateOutputType | null
    _max: DeckMaxAggregateOutputType | null
  }

  type GetDeckGroupByPayload<T extends DeckGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DeckGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DeckGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DeckGroupByOutputType[P]>
            : GetScalarType<T[P], DeckGroupByOutputType[P]>
        }
      >
    >


  export type DeckSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    roomId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    bakugans?: boolean | Deck$bakugansArgs<ExtArgs>
    AbilityCardDeck?: boolean | Deck$AbilityCardDeckArgs<ExtArgs>
    ExclusiveAbilityCardDeck?: boolean | Deck$ExclusiveAbilityCardDeckArgs<ExtArgs>
    GateCardDeck?: boolean | Deck$GateCardDeckArgs<ExtArgs>
    Room?: boolean | Deck$RoomArgs<ExtArgs>
    _count?: boolean | DeckCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["deck"]>

  export type DeckSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    roomId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["deck"]>

  export type DeckSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    roomId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["deck"]>

  export type DeckSelectScalar = {
    id?: boolean
    name?: boolean
    userId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    roomId?: boolean
  }

  export type DeckOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "userId" | "createdAt" | "updatedAt" | "roomId", ExtArgs["result"]["deck"]>
  export type DeckInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    bakugans?: boolean | Deck$bakugansArgs<ExtArgs>
    AbilityCardDeck?: boolean | Deck$AbilityCardDeckArgs<ExtArgs>
    ExclusiveAbilityCardDeck?: boolean | Deck$ExclusiveAbilityCardDeckArgs<ExtArgs>
    GateCardDeck?: boolean | Deck$GateCardDeckArgs<ExtArgs>
    Room?: boolean | Deck$RoomArgs<ExtArgs>
    _count?: boolean | DeckCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DeckIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type DeckIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $DeckPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Deck"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      bakugans: Prisma.$BakuganPayload<ExtArgs>[]
      AbilityCardDeck: Prisma.$AbilityCardDeckPayload<ExtArgs>[]
      ExclusiveAbilityCardDeck: Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>[]
      GateCardDeck: Prisma.$GateCardDeckPayload<ExtArgs>[]
      Room: Prisma.$RoomPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      userId: string
      createdAt: Date
      updatedAt: Date
      roomId: string | null
    }, ExtArgs["result"]["deck"]>
    composites: {}
  }

  type DeckGetPayload<S extends boolean | null | undefined | DeckDefaultArgs> = $Result.GetResult<Prisma.$DeckPayload, S>

  type DeckCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DeckFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DeckCountAggregateInputType | true
    }

  export interface DeckDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Deck'], meta: { name: 'Deck' } }
    /**
     * Find zero or one Deck that matches the filter.
     * @param {DeckFindUniqueArgs} args - Arguments to find a Deck
     * @example
     * // Get one Deck
     * const deck = await prisma.deck.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DeckFindUniqueArgs>(args: SelectSubset<T, DeckFindUniqueArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Deck that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DeckFindUniqueOrThrowArgs} args - Arguments to find a Deck
     * @example
     * // Get one Deck
     * const deck = await prisma.deck.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DeckFindUniqueOrThrowArgs>(args: SelectSubset<T, DeckFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Deck that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeckFindFirstArgs} args - Arguments to find a Deck
     * @example
     * // Get one Deck
     * const deck = await prisma.deck.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DeckFindFirstArgs>(args?: SelectSubset<T, DeckFindFirstArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Deck that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeckFindFirstOrThrowArgs} args - Arguments to find a Deck
     * @example
     * // Get one Deck
     * const deck = await prisma.deck.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DeckFindFirstOrThrowArgs>(args?: SelectSubset<T, DeckFindFirstOrThrowArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Decks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeckFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Decks
     * const decks = await prisma.deck.findMany()
     * 
     * // Get first 10 Decks
     * const decks = await prisma.deck.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const deckWithIdOnly = await prisma.deck.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DeckFindManyArgs>(args?: SelectSubset<T, DeckFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Deck.
     * @param {DeckCreateArgs} args - Arguments to create a Deck.
     * @example
     * // Create one Deck
     * const Deck = await prisma.deck.create({
     *   data: {
     *     // ... data to create a Deck
     *   }
     * })
     * 
     */
    create<T extends DeckCreateArgs>(args: SelectSubset<T, DeckCreateArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Decks.
     * @param {DeckCreateManyArgs} args - Arguments to create many Decks.
     * @example
     * // Create many Decks
     * const deck = await prisma.deck.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DeckCreateManyArgs>(args?: SelectSubset<T, DeckCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Decks and returns the data saved in the database.
     * @param {DeckCreateManyAndReturnArgs} args - Arguments to create many Decks.
     * @example
     * // Create many Decks
     * const deck = await prisma.deck.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Decks and only return the `id`
     * const deckWithIdOnly = await prisma.deck.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DeckCreateManyAndReturnArgs>(args?: SelectSubset<T, DeckCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Deck.
     * @param {DeckDeleteArgs} args - Arguments to delete one Deck.
     * @example
     * // Delete one Deck
     * const Deck = await prisma.deck.delete({
     *   where: {
     *     // ... filter to delete one Deck
     *   }
     * })
     * 
     */
    delete<T extends DeckDeleteArgs>(args: SelectSubset<T, DeckDeleteArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Deck.
     * @param {DeckUpdateArgs} args - Arguments to update one Deck.
     * @example
     * // Update one Deck
     * const deck = await prisma.deck.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DeckUpdateArgs>(args: SelectSubset<T, DeckUpdateArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Decks.
     * @param {DeckDeleteManyArgs} args - Arguments to filter Decks to delete.
     * @example
     * // Delete a few Decks
     * const { count } = await prisma.deck.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DeckDeleteManyArgs>(args?: SelectSubset<T, DeckDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Decks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeckUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Decks
     * const deck = await prisma.deck.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DeckUpdateManyArgs>(args: SelectSubset<T, DeckUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Decks and returns the data updated in the database.
     * @param {DeckUpdateManyAndReturnArgs} args - Arguments to update many Decks.
     * @example
     * // Update many Decks
     * const deck = await prisma.deck.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Decks and only return the `id`
     * const deckWithIdOnly = await prisma.deck.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DeckUpdateManyAndReturnArgs>(args: SelectSubset<T, DeckUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Deck.
     * @param {DeckUpsertArgs} args - Arguments to update or create a Deck.
     * @example
     * // Update or create a Deck
     * const deck = await prisma.deck.upsert({
     *   create: {
     *     // ... data to create a Deck
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Deck we want to update
     *   }
     * })
     */
    upsert<T extends DeckUpsertArgs>(args: SelectSubset<T, DeckUpsertArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Decks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeckCountArgs} args - Arguments to filter Decks to count.
     * @example
     * // Count the number of Decks
     * const count = await prisma.deck.count({
     *   where: {
     *     // ... the filter for the Decks we want to count
     *   }
     * })
    **/
    count<T extends DeckCountArgs>(
      args?: Subset<T, DeckCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DeckCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Deck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeckAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DeckAggregateArgs>(args: Subset<T, DeckAggregateArgs>): Prisma.PrismaPromise<GetDeckAggregateType<T>>

    /**
     * Group by Deck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DeckGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DeckGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DeckGroupByArgs['orderBy'] }
        : { orderBy?: DeckGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DeckGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDeckGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Deck model
   */
  readonly fields: DeckFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Deck.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DeckClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    bakugans<T extends Deck$bakugansArgs<ExtArgs> = {}>(args?: Subset<T, Deck$bakugansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BakuganPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    AbilityCardDeck<T extends Deck$AbilityCardDeckArgs<ExtArgs> = {}>(args?: Subset<T, Deck$AbilityCardDeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ExclusiveAbilityCardDeck<T extends Deck$ExclusiveAbilityCardDeckArgs<ExtArgs> = {}>(args?: Subset<T, Deck$ExclusiveAbilityCardDeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    GateCardDeck<T extends Deck$GateCardDeckArgs<ExtArgs> = {}>(args?: Subset<T, Deck$GateCardDeckArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Room<T extends Deck$RoomArgs<ExtArgs> = {}>(args?: Subset<T, Deck$RoomArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Deck model
   */
  interface DeckFieldRefs {
    readonly id: FieldRef<"Deck", 'String'>
    readonly name: FieldRef<"Deck", 'String'>
    readonly userId: FieldRef<"Deck", 'String'>
    readonly createdAt: FieldRef<"Deck", 'DateTime'>
    readonly updatedAt: FieldRef<"Deck", 'DateTime'>
    readonly roomId: FieldRef<"Deck", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Deck findUnique
   */
  export type DeckFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * Filter, which Deck to fetch.
     */
    where: DeckWhereUniqueInput
  }

  /**
   * Deck findUniqueOrThrow
   */
  export type DeckFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * Filter, which Deck to fetch.
     */
    where: DeckWhereUniqueInput
  }

  /**
   * Deck findFirst
   */
  export type DeckFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * Filter, which Deck to fetch.
     */
    where?: DeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Decks to fetch.
     */
    orderBy?: DeckOrderByWithRelationInput | DeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Decks.
     */
    cursor?: DeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Decks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Decks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Decks.
     */
    distinct?: DeckScalarFieldEnum | DeckScalarFieldEnum[]
  }

  /**
   * Deck findFirstOrThrow
   */
  export type DeckFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * Filter, which Deck to fetch.
     */
    where?: DeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Decks to fetch.
     */
    orderBy?: DeckOrderByWithRelationInput | DeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Decks.
     */
    cursor?: DeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Decks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Decks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Decks.
     */
    distinct?: DeckScalarFieldEnum | DeckScalarFieldEnum[]
  }

  /**
   * Deck findMany
   */
  export type DeckFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * Filter, which Decks to fetch.
     */
    where?: DeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Decks to fetch.
     */
    orderBy?: DeckOrderByWithRelationInput | DeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Decks.
     */
    cursor?: DeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Decks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Decks.
     */
    skip?: number
    distinct?: DeckScalarFieldEnum | DeckScalarFieldEnum[]
  }

  /**
   * Deck create
   */
  export type DeckCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * The data needed to create a Deck.
     */
    data: XOR<DeckCreateInput, DeckUncheckedCreateInput>
  }

  /**
   * Deck createMany
   */
  export type DeckCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Decks.
     */
    data: DeckCreateManyInput | DeckCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Deck createManyAndReturn
   */
  export type DeckCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * The data used to create many Decks.
     */
    data: DeckCreateManyInput | DeckCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Deck update
   */
  export type DeckUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * The data needed to update a Deck.
     */
    data: XOR<DeckUpdateInput, DeckUncheckedUpdateInput>
    /**
     * Choose, which Deck to update.
     */
    where: DeckWhereUniqueInput
  }

  /**
   * Deck updateMany
   */
  export type DeckUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Decks.
     */
    data: XOR<DeckUpdateManyMutationInput, DeckUncheckedUpdateManyInput>
    /**
     * Filter which Decks to update
     */
    where?: DeckWhereInput
    /**
     * Limit how many Decks to update.
     */
    limit?: number
  }

  /**
   * Deck updateManyAndReturn
   */
  export type DeckUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * The data used to update Decks.
     */
    data: XOR<DeckUpdateManyMutationInput, DeckUncheckedUpdateManyInput>
    /**
     * Filter which Decks to update
     */
    where?: DeckWhereInput
    /**
     * Limit how many Decks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Deck upsert
   */
  export type DeckUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * The filter to search for the Deck to update in case it exists.
     */
    where: DeckWhereUniqueInput
    /**
     * In case the Deck found by the `where` argument doesn't exist, create a new Deck with this data.
     */
    create: XOR<DeckCreateInput, DeckUncheckedCreateInput>
    /**
     * In case the Deck was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DeckUpdateInput, DeckUncheckedUpdateInput>
  }

  /**
   * Deck delete
   */
  export type DeckDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    /**
     * Filter which Deck to delete.
     */
    where: DeckWhereUniqueInput
  }

  /**
   * Deck deleteMany
   */
  export type DeckDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Decks to delete
     */
    where?: DeckWhereInput
    /**
     * Limit how many Decks to delete.
     */
    limit?: number
  }

  /**
   * Deck.bakugans
   */
  export type Deck$bakugansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bakugan
     */
    select?: BakuganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bakugan
     */
    omit?: BakuganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BakuganInclude<ExtArgs> | null
    where?: BakuganWhereInput
    orderBy?: BakuganOrderByWithRelationInput | BakuganOrderByWithRelationInput[]
    cursor?: BakuganWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BakuganScalarFieldEnum | BakuganScalarFieldEnum[]
  }

  /**
   * Deck.AbilityCardDeck
   */
  export type Deck$AbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    where?: AbilityCardDeckWhereInput
    orderBy?: AbilityCardDeckOrderByWithRelationInput | AbilityCardDeckOrderByWithRelationInput[]
    cursor?: AbilityCardDeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AbilityCardDeckScalarFieldEnum | AbilityCardDeckScalarFieldEnum[]
  }

  /**
   * Deck.ExclusiveAbilityCardDeck
   */
  export type Deck$ExclusiveAbilityCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    where?: ExclusiveAbilityCardDeckWhereInput
    orderBy?: ExclusiveAbilityCardDeckOrderByWithRelationInput | ExclusiveAbilityCardDeckOrderByWithRelationInput[]
    cursor?: ExclusiveAbilityCardDeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExclusiveAbilityCardDeckScalarFieldEnum | ExclusiveAbilityCardDeckScalarFieldEnum[]
  }

  /**
   * Deck.GateCardDeck
   */
  export type Deck$GateCardDeckArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    where?: GateCardDeckWhereInput
    orderBy?: GateCardDeckOrderByWithRelationInput | GateCardDeckOrderByWithRelationInput[]
    cursor?: GateCardDeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GateCardDeckScalarFieldEnum | GateCardDeckScalarFieldEnum[]
  }

  /**
   * Deck.Room
   */
  export type Deck$RoomArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    where?: RoomWhereInput
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    cursor?: RoomWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * Deck without action
   */
  export type DeckDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
  }


  /**
   * Model AbilityCardDeck
   */

  export type AggregateAbilityCardDeck = {
    _count: AbilityCardDeckCountAggregateOutputType | null
    _min: AbilityCardDeckMinAggregateOutputType | null
    _max: AbilityCardDeckMaxAggregateOutputType | null
  }

  export type AbilityCardDeckMinAggregateOutputType = {
    id: string | null
    abilityCardId: string | null
    deckId: string | null
  }

  export type AbilityCardDeckMaxAggregateOutputType = {
    id: string | null
    abilityCardId: string | null
    deckId: string | null
  }

  export type AbilityCardDeckCountAggregateOutputType = {
    id: number
    abilityCardId: number
    deckId: number
    _all: number
  }


  export type AbilityCardDeckMinAggregateInputType = {
    id?: true
    abilityCardId?: true
    deckId?: true
  }

  export type AbilityCardDeckMaxAggregateInputType = {
    id?: true
    abilityCardId?: true
    deckId?: true
  }

  export type AbilityCardDeckCountAggregateInputType = {
    id?: true
    abilityCardId?: true
    deckId?: true
    _all?: true
  }

  export type AbilityCardDeckAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AbilityCardDeck to aggregate.
     */
    where?: AbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCardDecks to fetch.
     */
    orderBy?: AbilityCardDeckOrderByWithRelationInput | AbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AbilityCardDecks
    **/
    _count?: true | AbilityCardDeckCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AbilityCardDeckMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AbilityCardDeckMaxAggregateInputType
  }

  export type GetAbilityCardDeckAggregateType<T extends AbilityCardDeckAggregateArgs> = {
        [P in keyof T & keyof AggregateAbilityCardDeck]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAbilityCardDeck[P]>
      : GetScalarType<T[P], AggregateAbilityCardDeck[P]>
  }




  export type AbilityCardDeckGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AbilityCardDeckWhereInput
    orderBy?: AbilityCardDeckOrderByWithAggregationInput | AbilityCardDeckOrderByWithAggregationInput[]
    by: AbilityCardDeckScalarFieldEnum[] | AbilityCardDeckScalarFieldEnum
    having?: AbilityCardDeckScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AbilityCardDeckCountAggregateInputType | true
    _min?: AbilityCardDeckMinAggregateInputType
    _max?: AbilityCardDeckMaxAggregateInputType
  }

  export type AbilityCardDeckGroupByOutputType = {
    id: string
    abilityCardId: string
    deckId: string
    _count: AbilityCardDeckCountAggregateOutputType | null
    _min: AbilityCardDeckMinAggregateOutputType | null
    _max: AbilityCardDeckMaxAggregateOutputType | null
  }

  type GetAbilityCardDeckGroupByPayload<T extends AbilityCardDeckGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AbilityCardDeckGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AbilityCardDeckGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AbilityCardDeckGroupByOutputType[P]>
            : GetScalarType<T[P], AbilityCardDeckGroupByOutputType[P]>
        }
      >
    >


  export type AbilityCardDeckSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    abilityCardId?: boolean
    deckId?: boolean
    abilityCard?: boolean | AbilityCardDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["abilityCardDeck"]>

  export type AbilityCardDeckSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    abilityCardId?: boolean
    deckId?: boolean
    abilityCard?: boolean | AbilityCardDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["abilityCardDeck"]>

  export type AbilityCardDeckSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    abilityCardId?: boolean
    deckId?: boolean
    abilityCard?: boolean | AbilityCardDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["abilityCardDeck"]>

  export type AbilityCardDeckSelectScalar = {
    id?: boolean
    abilityCardId?: boolean
    deckId?: boolean
  }

  export type AbilityCardDeckOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "abilityCardId" | "deckId", ExtArgs["result"]["abilityCardDeck"]>
  export type AbilityCardDeckInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    abilityCard?: boolean | AbilityCardDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }
  export type AbilityCardDeckIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    abilityCard?: boolean | AbilityCardDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }
  export type AbilityCardDeckIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    abilityCard?: boolean | AbilityCardDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }

  export type $AbilityCardDeckPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AbilityCardDeck"
    objects: {
      abilityCard: Prisma.$AbilityCardPayload<ExtArgs>
      deck: Prisma.$DeckPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      abilityCardId: string
      deckId: string
    }, ExtArgs["result"]["abilityCardDeck"]>
    composites: {}
  }

  type AbilityCardDeckGetPayload<S extends boolean | null | undefined | AbilityCardDeckDefaultArgs> = $Result.GetResult<Prisma.$AbilityCardDeckPayload, S>

  type AbilityCardDeckCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AbilityCardDeckFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AbilityCardDeckCountAggregateInputType | true
    }

  export interface AbilityCardDeckDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AbilityCardDeck'], meta: { name: 'AbilityCardDeck' } }
    /**
     * Find zero or one AbilityCardDeck that matches the filter.
     * @param {AbilityCardDeckFindUniqueArgs} args - Arguments to find a AbilityCardDeck
     * @example
     * // Get one AbilityCardDeck
     * const abilityCardDeck = await prisma.abilityCardDeck.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AbilityCardDeckFindUniqueArgs>(args: SelectSubset<T, AbilityCardDeckFindUniqueArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AbilityCardDeck that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AbilityCardDeckFindUniqueOrThrowArgs} args - Arguments to find a AbilityCardDeck
     * @example
     * // Get one AbilityCardDeck
     * const abilityCardDeck = await prisma.abilityCardDeck.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AbilityCardDeckFindUniqueOrThrowArgs>(args: SelectSubset<T, AbilityCardDeckFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AbilityCardDeck that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardDeckFindFirstArgs} args - Arguments to find a AbilityCardDeck
     * @example
     * // Get one AbilityCardDeck
     * const abilityCardDeck = await prisma.abilityCardDeck.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AbilityCardDeckFindFirstArgs>(args?: SelectSubset<T, AbilityCardDeckFindFirstArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AbilityCardDeck that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardDeckFindFirstOrThrowArgs} args - Arguments to find a AbilityCardDeck
     * @example
     * // Get one AbilityCardDeck
     * const abilityCardDeck = await prisma.abilityCardDeck.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AbilityCardDeckFindFirstOrThrowArgs>(args?: SelectSubset<T, AbilityCardDeckFindFirstOrThrowArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AbilityCardDecks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardDeckFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AbilityCardDecks
     * const abilityCardDecks = await prisma.abilityCardDeck.findMany()
     * 
     * // Get first 10 AbilityCardDecks
     * const abilityCardDecks = await prisma.abilityCardDeck.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const abilityCardDeckWithIdOnly = await prisma.abilityCardDeck.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AbilityCardDeckFindManyArgs>(args?: SelectSubset<T, AbilityCardDeckFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AbilityCardDeck.
     * @param {AbilityCardDeckCreateArgs} args - Arguments to create a AbilityCardDeck.
     * @example
     * // Create one AbilityCardDeck
     * const AbilityCardDeck = await prisma.abilityCardDeck.create({
     *   data: {
     *     // ... data to create a AbilityCardDeck
     *   }
     * })
     * 
     */
    create<T extends AbilityCardDeckCreateArgs>(args: SelectSubset<T, AbilityCardDeckCreateArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AbilityCardDecks.
     * @param {AbilityCardDeckCreateManyArgs} args - Arguments to create many AbilityCardDecks.
     * @example
     * // Create many AbilityCardDecks
     * const abilityCardDeck = await prisma.abilityCardDeck.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AbilityCardDeckCreateManyArgs>(args?: SelectSubset<T, AbilityCardDeckCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AbilityCardDecks and returns the data saved in the database.
     * @param {AbilityCardDeckCreateManyAndReturnArgs} args - Arguments to create many AbilityCardDecks.
     * @example
     * // Create many AbilityCardDecks
     * const abilityCardDeck = await prisma.abilityCardDeck.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AbilityCardDecks and only return the `id`
     * const abilityCardDeckWithIdOnly = await prisma.abilityCardDeck.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AbilityCardDeckCreateManyAndReturnArgs>(args?: SelectSubset<T, AbilityCardDeckCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AbilityCardDeck.
     * @param {AbilityCardDeckDeleteArgs} args - Arguments to delete one AbilityCardDeck.
     * @example
     * // Delete one AbilityCardDeck
     * const AbilityCardDeck = await prisma.abilityCardDeck.delete({
     *   where: {
     *     // ... filter to delete one AbilityCardDeck
     *   }
     * })
     * 
     */
    delete<T extends AbilityCardDeckDeleteArgs>(args: SelectSubset<T, AbilityCardDeckDeleteArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AbilityCardDeck.
     * @param {AbilityCardDeckUpdateArgs} args - Arguments to update one AbilityCardDeck.
     * @example
     * // Update one AbilityCardDeck
     * const abilityCardDeck = await prisma.abilityCardDeck.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AbilityCardDeckUpdateArgs>(args: SelectSubset<T, AbilityCardDeckUpdateArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AbilityCardDecks.
     * @param {AbilityCardDeckDeleteManyArgs} args - Arguments to filter AbilityCardDecks to delete.
     * @example
     * // Delete a few AbilityCardDecks
     * const { count } = await prisma.abilityCardDeck.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AbilityCardDeckDeleteManyArgs>(args?: SelectSubset<T, AbilityCardDeckDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AbilityCardDecks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardDeckUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AbilityCardDecks
     * const abilityCardDeck = await prisma.abilityCardDeck.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AbilityCardDeckUpdateManyArgs>(args: SelectSubset<T, AbilityCardDeckUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AbilityCardDecks and returns the data updated in the database.
     * @param {AbilityCardDeckUpdateManyAndReturnArgs} args - Arguments to update many AbilityCardDecks.
     * @example
     * // Update many AbilityCardDecks
     * const abilityCardDeck = await prisma.abilityCardDeck.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AbilityCardDecks and only return the `id`
     * const abilityCardDeckWithIdOnly = await prisma.abilityCardDeck.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AbilityCardDeckUpdateManyAndReturnArgs>(args: SelectSubset<T, AbilityCardDeckUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AbilityCardDeck.
     * @param {AbilityCardDeckUpsertArgs} args - Arguments to update or create a AbilityCardDeck.
     * @example
     * // Update or create a AbilityCardDeck
     * const abilityCardDeck = await prisma.abilityCardDeck.upsert({
     *   create: {
     *     // ... data to create a AbilityCardDeck
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AbilityCardDeck we want to update
     *   }
     * })
     */
    upsert<T extends AbilityCardDeckUpsertArgs>(args: SelectSubset<T, AbilityCardDeckUpsertArgs<ExtArgs>>): Prisma__AbilityCardDeckClient<$Result.GetResult<Prisma.$AbilityCardDeckPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AbilityCardDecks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardDeckCountArgs} args - Arguments to filter AbilityCardDecks to count.
     * @example
     * // Count the number of AbilityCardDecks
     * const count = await prisma.abilityCardDeck.count({
     *   where: {
     *     // ... the filter for the AbilityCardDecks we want to count
     *   }
     * })
    **/
    count<T extends AbilityCardDeckCountArgs>(
      args?: Subset<T, AbilityCardDeckCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AbilityCardDeckCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AbilityCardDeck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardDeckAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AbilityCardDeckAggregateArgs>(args: Subset<T, AbilityCardDeckAggregateArgs>): Prisma.PrismaPromise<GetAbilityCardDeckAggregateType<T>>

    /**
     * Group by AbilityCardDeck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbilityCardDeckGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AbilityCardDeckGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AbilityCardDeckGroupByArgs['orderBy'] }
        : { orderBy?: AbilityCardDeckGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AbilityCardDeckGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAbilityCardDeckGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AbilityCardDeck model
   */
  readonly fields: AbilityCardDeckFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AbilityCardDeck.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AbilityCardDeckClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    abilityCard<T extends AbilityCardDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AbilityCardDefaultArgs<ExtArgs>>): Prisma__AbilityCardClient<$Result.GetResult<Prisma.$AbilityCardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    deck<T extends DeckDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DeckDefaultArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AbilityCardDeck model
   */
  interface AbilityCardDeckFieldRefs {
    readonly id: FieldRef<"AbilityCardDeck", 'String'>
    readonly abilityCardId: FieldRef<"AbilityCardDeck", 'String'>
    readonly deckId: FieldRef<"AbilityCardDeck", 'String'>
  }
    

  // Custom InputTypes
  /**
   * AbilityCardDeck findUnique
   */
  export type AbilityCardDeckFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCardDeck to fetch.
     */
    where: AbilityCardDeckWhereUniqueInput
  }

  /**
   * AbilityCardDeck findUniqueOrThrow
   */
  export type AbilityCardDeckFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCardDeck to fetch.
     */
    where: AbilityCardDeckWhereUniqueInput
  }

  /**
   * AbilityCardDeck findFirst
   */
  export type AbilityCardDeckFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCardDeck to fetch.
     */
    where?: AbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCardDecks to fetch.
     */
    orderBy?: AbilityCardDeckOrderByWithRelationInput | AbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AbilityCardDecks.
     */
    cursor?: AbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AbilityCardDecks.
     */
    distinct?: AbilityCardDeckScalarFieldEnum | AbilityCardDeckScalarFieldEnum[]
  }

  /**
   * AbilityCardDeck findFirstOrThrow
   */
  export type AbilityCardDeckFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCardDeck to fetch.
     */
    where?: AbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCardDecks to fetch.
     */
    orderBy?: AbilityCardDeckOrderByWithRelationInput | AbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AbilityCardDecks.
     */
    cursor?: AbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AbilityCardDecks.
     */
    distinct?: AbilityCardDeckScalarFieldEnum | AbilityCardDeckScalarFieldEnum[]
  }

  /**
   * AbilityCardDeck findMany
   */
  export type AbilityCardDeckFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which AbilityCardDecks to fetch.
     */
    where?: AbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AbilityCardDecks to fetch.
     */
    orderBy?: AbilityCardDeckOrderByWithRelationInput | AbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AbilityCardDecks.
     */
    cursor?: AbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AbilityCardDecks.
     */
    skip?: number
    distinct?: AbilityCardDeckScalarFieldEnum | AbilityCardDeckScalarFieldEnum[]
  }

  /**
   * AbilityCardDeck create
   */
  export type AbilityCardDeckCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * The data needed to create a AbilityCardDeck.
     */
    data: XOR<AbilityCardDeckCreateInput, AbilityCardDeckUncheckedCreateInput>
  }

  /**
   * AbilityCardDeck createMany
   */
  export type AbilityCardDeckCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AbilityCardDecks.
     */
    data: AbilityCardDeckCreateManyInput | AbilityCardDeckCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AbilityCardDeck createManyAndReturn
   */
  export type AbilityCardDeckCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * The data used to create many AbilityCardDecks.
     */
    data: AbilityCardDeckCreateManyInput | AbilityCardDeckCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AbilityCardDeck update
   */
  export type AbilityCardDeckUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * The data needed to update a AbilityCardDeck.
     */
    data: XOR<AbilityCardDeckUpdateInput, AbilityCardDeckUncheckedUpdateInput>
    /**
     * Choose, which AbilityCardDeck to update.
     */
    where: AbilityCardDeckWhereUniqueInput
  }

  /**
   * AbilityCardDeck updateMany
   */
  export type AbilityCardDeckUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AbilityCardDecks.
     */
    data: XOR<AbilityCardDeckUpdateManyMutationInput, AbilityCardDeckUncheckedUpdateManyInput>
    /**
     * Filter which AbilityCardDecks to update
     */
    where?: AbilityCardDeckWhereInput
    /**
     * Limit how many AbilityCardDecks to update.
     */
    limit?: number
  }

  /**
   * AbilityCardDeck updateManyAndReturn
   */
  export type AbilityCardDeckUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * The data used to update AbilityCardDecks.
     */
    data: XOR<AbilityCardDeckUpdateManyMutationInput, AbilityCardDeckUncheckedUpdateManyInput>
    /**
     * Filter which AbilityCardDecks to update
     */
    where?: AbilityCardDeckWhereInput
    /**
     * Limit how many AbilityCardDecks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AbilityCardDeck upsert
   */
  export type AbilityCardDeckUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * The filter to search for the AbilityCardDeck to update in case it exists.
     */
    where: AbilityCardDeckWhereUniqueInput
    /**
     * In case the AbilityCardDeck found by the `where` argument doesn't exist, create a new AbilityCardDeck with this data.
     */
    create: XOR<AbilityCardDeckCreateInput, AbilityCardDeckUncheckedCreateInput>
    /**
     * In case the AbilityCardDeck was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AbilityCardDeckUpdateInput, AbilityCardDeckUncheckedUpdateInput>
  }

  /**
   * AbilityCardDeck delete
   */
  export type AbilityCardDeckDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter which AbilityCardDeck to delete.
     */
    where: AbilityCardDeckWhereUniqueInput
  }

  /**
   * AbilityCardDeck deleteMany
   */
  export type AbilityCardDeckDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AbilityCardDecks to delete
     */
    where?: AbilityCardDeckWhereInput
    /**
     * Limit how many AbilityCardDecks to delete.
     */
    limit?: number
  }

  /**
   * AbilityCardDeck without action
   */
  export type AbilityCardDeckDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AbilityCardDeck
     */
    select?: AbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AbilityCardDeck
     */
    omit?: AbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbilityCardDeckInclude<ExtArgs> | null
  }


  /**
   * Model ExclusiveAbilityCardDeck
   */

  export type AggregateExclusiveAbilityCardDeck = {
    _count: ExclusiveAbilityCardDeckCountAggregateOutputType | null
    _min: ExclusiveAbilityCardDeckMinAggregateOutputType | null
    _max: ExclusiveAbilityCardDeckMaxAggregateOutputType | null
  }

  export type ExclusiveAbilityCardDeckMinAggregateOutputType = {
    id: string | null
    exclusiveAbilityCardsId: string | null
    deckId: string | null
  }

  export type ExclusiveAbilityCardDeckMaxAggregateOutputType = {
    id: string | null
    exclusiveAbilityCardsId: string | null
    deckId: string | null
  }

  export type ExclusiveAbilityCardDeckCountAggregateOutputType = {
    id: number
    exclusiveAbilityCardsId: number
    deckId: number
    _all: number
  }


  export type ExclusiveAbilityCardDeckMinAggregateInputType = {
    id?: true
    exclusiveAbilityCardsId?: true
    deckId?: true
  }

  export type ExclusiveAbilityCardDeckMaxAggregateInputType = {
    id?: true
    exclusiveAbilityCardsId?: true
    deckId?: true
  }

  export type ExclusiveAbilityCardDeckCountAggregateInputType = {
    id?: true
    exclusiveAbilityCardsId?: true
    deckId?: true
    _all?: true
  }

  export type ExclusiveAbilityCardDeckAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExclusiveAbilityCardDeck to aggregate.
     */
    where?: ExclusiveAbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusiveAbilityCardDecks to fetch.
     */
    orderBy?: ExclusiveAbilityCardDeckOrderByWithRelationInput | ExclusiveAbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExclusiveAbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusiveAbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusiveAbilityCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExclusiveAbilityCardDecks
    **/
    _count?: true | ExclusiveAbilityCardDeckCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExclusiveAbilityCardDeckMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExclusiveAbilityCardDeckMaxAggregateInputType
  }

  export type GetExclusiveAbilityCardDeckAggregateType<T extends ExclusiveAbilityCardDeckAggregateArgs> = {
        [P in keyof T & keyof AggregateExclusiveAbilityCardDeck]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExclusiveAbilityCardDeck[P]>
      : GetScalarType<T[P], AggregateExclusiveAbilityCardDeck[P]>
  }




  export type ExclusiveAbilityCardDeckGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExclusiveAbilityCardDeckWhereInput
    orderBy?: ExclusiveAbilityCardDeckOrderByWithAggregationInput | ExclusiveAbilityCardDeckOrderByWithAggregationInput[]
    by: ExclusiveAbilityCardDeckScalarFieldEnum[] | ExclusiveAbilityCardDeckScalarFieldEnum
    having?: ExclusiveAbilityCardDeckScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExclusiveAbilityCardDeckCountAggregateInputType | true
    _min?: ExclusiveAbilityCardDeckMinAggregateInputType
    _max?: ExclusiveAbilityCardDeckMaxAggregateInputType
  }

  export type ExclusiveAbilityCardDeckGroupByOutputType = {
    id: string
    exclusiveAbilityCardsId: string
    deckId: string
    _count: ExclusiveAbilityCardDeckCountAggregateOutputType | null
    _min: ExclusiveAbilityCardDeckMinAggregateOutputType | null
    _max: ExclusiveAbilityCardDeckMaxAggregateOutputType | null
  }

  type GetExclusiveAbilityCardDeckGroupByPayload<T extends ExclusiveAbilityCardDeckGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExclusiveAbilityCardDeckGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExclusiveAbilityCardDeckGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExclusiveAbilityCardDeckGroupByOutputType[P]>
            : GetScalarType<T[P], ExclusiveAbilityCardDeckGroupByOutputType[P]>
        }
      >
    >


  export type ExclusiveAbilityCardDeckSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exclusiveAbilityCardsId?: boolean
    deckId?: boolean
    exclusiveAbilityCards?: boolean | ExclusivesAbilityCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exclusiveAbilityCardDeck"]>

  export type ExclusiveAbilityCardDeckSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exclusiveAbilityCardsId?: boolean
    deckId?: boolean
    exclusiveAbilityCards?: boolean | ExclusivesAbilityCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exclusiveAbilityCardDeck"]>

  export type ExclusiveAbilityCardDeckSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exclusiveAbilityCardsId?: boolean
    deckId?: boolean
    exclusiveAbilityCards?: boolean | ExclusivesAbilityCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exclusiveAbilityCardDeck"]>

  export type ExclusiveAbilityCardDeckSelectScalar = {
    id?: boolean
    exclusiveAbilityCardsId?: boolean
    deckId?: boolean
  }

  export type ExclusiveAbilityCardDeckOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "exclusiveAbilityCardsId" | "deckId", ExtArgs["result"]["exclusiveAbilityCardDeck"]>
  export type ExclusiveAbilityCardDeckInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exclusiveAbilityCards?: boolean | ExclusivesAbilityCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }
  export type ExclusiveAbilityCardDeckIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exclusiveAbilityCards?: boolean | ExclusivesAbilityCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }
  export type ExclusiveAbilityCardDeckIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exclusiveAbilityCards?: boolean | ExclusivesAbilityCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }

  export type $ExclusiveAbilityCardDeckPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExclusiveAbilityCardDeck"
    objects: {
      exclusiveAbilityCards: Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>
      deck: Prisma.$DeckPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      exclusiveAbilityCardsId: string
      deckId: string
    }, ExtArgs["result"]["exclusiveAbilityCardDeck"]>
    composites: {}
  }

  type ExclusiveAbilityCardDeckGetPayload<S extends boolean | null | undefined | ExclusiveAbilityCardDeckDefaultArgs> = $Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload, S>

  type ExclusiveAbilityCardDeckCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExclusiveAbilityCardDeckFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExclusiveAbilityCardDeckCountAggregateInputType | true
    }

  export interface ExclusiveAbilityCardDeckDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExclusiveAbilityCardDeck'], meta: { name: 'ExclusiveAbilityCardDeck' } }
    /**
     * Find zero or one ExclusiveAbilityCardDeck that matches the filter.
     * @param {ExclusiveAbilityCardDeckFindUniqueArgs} args - Arguments to find a ExclusiveAbilityCardDeck
     * @example
     * // Get one ExclusiveAbilityCardDeck
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExclusiveAbilityCardDeckFindUniqueArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckFindUniqueArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExclusiveAbilityCardDeck that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExclusiveAbilityCardDeckFindUniqueOrThrowArgs} args - Arguments to find a ExclusiveAbilityCardDeck
     * @example
     * // Get one ExclusiveAbilityCardDeck
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExclusiveAbilityCardDeckFindUniqueOrThrowArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExclusiveAbilityCardDeck that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusiveAbilityCardDeckFindFirstArgs} args - Arguments to find a ExclusiveAbilityCardDeck
     * @example
     * // Get one ExclusiveAbilityCardDeck
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExclusiveAbilityCardDeckFindFirstArgs>(args?: SelectSubset<T, ExclusiveAbilityCardDeckFindFirstArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExclusiveAbilityCardDeck that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusiveAbilityCardDeckFindFirstOrThrowArgs} args - Arguments to find a ExclusiveAbilityCardDeck
     * @example
     * // Get one ExclusiveAbilityCardDeck
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExclusiveAbilityCardDeckFindFirstOrThrowArgs>(args?: SelectSubset<T, ExclusiveAbilityCardDeckFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExclusiveAbilityCardDecks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusiveAbilityCardDeckFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExclusiveAbilityCardDecks
     * const exclusiveAbilityCardDecks = await prisma.exclusiveAbilityCardDeck.findMany()
     * 
     * // Get first 10 ExclusiveAbilityCardDecks
     * const exclusiveAbilityCardDecks = await prisma.exclusiveAbilityCardDeck.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const exclusiveAbilityCardDeckWithIdOnly = await prisma.exclusiveAbilityCardDeck.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExclusiveAbilityCardDeckFindManyArgs>(args?: SelectSubset<T, ExclusiveAbilityCardDeckFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExclusiveAbilityCardDeck.
     * @param {ExclusiveAbilityCardDeckCreateArgs} args - Arguments to create a ExclusiveAbilityCardDeck.
     * @example
     * // Create one ExclusiveAbilityCardDeck
     * const ExclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.create({
     *   data: {
     *     // ... data to create a ExclusiveAbilityCardDeck
     *   }
     * })
     * 
     */
    create<T extends ExclusiveAbilityCardDeckCreateArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckCreateArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExclusiveAbilityCardDecks.
     * @param {ExclusiveAbilityCardDeckCreateManyArgs} args - Arguments to create many ExclusiveAbilityCardDecks.
     * @example
     * // Create many ExclusiveAbilityCardDecks
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExclusiveAbilityCardDeckCreateManyArgs>(args?: SelectSubset<T, ExclusiveAbilityCardDeckCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExclusiveAbilityCardDecks and returns the data saved in the database.
     * @param {ExclusiveAbilityCardDeckCreateManyAndReturnArgs} args - Arguments to create many ExclusiveAbilityCardDecks.
     * @example
     * // Create many ExclusiveAbilityCardDecks
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExclusiveAbilityCardDecks and only return the `id`
     * const exclusiveAbilityCardDeckWithIdOnly = await prisma.exclusiveAbilityCardDeck.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExclusiveAbilityCardDeckCreateManyAndReturnArgs>(args?: SelectSubset<T, ExclusiveAbilityCardDeckCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExclusiveAbilityCardDeck.
     * @param {ExclusiveAbilityCardDeckDeleteArgs} args - Arguments to delete one ExclusiveAbilityCardDeck.
     * @example
     * // Delete one ExclusiveAbilityCardDeck
     * const ExclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.delete({
     *   where: {
     *     // ... filter to delete one ExclusiveAbilityCardDeck
     *   }
     * })
     * 
     */
    delete<T extends ExclusiveAbilityCardDeckDeleteArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckDeleteArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExclusiveAbilityCardDeck.
     * @param {ExclusiveAbilityCardDeckUpdateArgs} args - Arguments to update one ExclusiveAbilityCardDeck.
     * @example
     * // Update one ExclusiveAbilityCardDeck
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExclusiveAbilityCardDeckUpdateArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckUpdateArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExclusiveAbilityCardDecks.
     * @param {ExclusiveAbilityCardDeckDeleteManyArgs} args - Arguments to filter ExclusiveAbilityCardDecks to delete.
     * @example
     * // Delete a few ExclusiveAbilityCardDecks
     * const { count } = await prisma.exclusiveAbilityCardDeck.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExclusiveAbilityCardDeckDeleteManyArgs>(args?: SelectSubset<T, ExclusiveAbilityCardDeckDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExclusiveAbilityCardDecks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusiveAbilityCardDeckUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExclusiveAbilityCardDecks
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExclusiveAbilityCardDeckUpdateManyArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExclusiveAbilityCardDecks and returns the data updated in the database.
     * @param {ExclusiveAbilityCardDeckUpdateManyAndReturnArgs} args - Arguments to update many ExclusiveAbilityCardDecks.
     * @example
     * // Update many ExclusiveAbilityCardDecks
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExclusiveAbilityCardDecks and only return the `id`
     * const exclusiveAbilityCardDeckWithIdOnly = await prisma.exclusiveAbilityCardDeck.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExclusiveAbilityCardDeckUpdateManyAndReturnArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExclusiveAbilityCardDeck.
     * @param {ExclusiveAbilityCardDeckUpsertArgs} args - Arguments to update or create a ExclusiveAbilityCardDeck.
     * @example
     * // Update or create a ExclusiveAbilityCardDeck
     * const exclusiveAbilityCardDeck = await prisma.exclusiveAbilityCardDeck.upsert({
     *   create: {
     *     // ... data to create a ExclusiveAbilityCardDeck
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExclusiveAbilityCardDeck we want to update
     *   }
     * })
     */
    upsert<T extends ExclusiveAbilityCardDeckUpsertArgs>(args: SelectSubset<T, ExclusiveAbilityCardDeckUpsertArgs<ExtArgs>>): Prisma__ExclusiveAbilityCardDeckClient<$Result.GetResult<Prisma.$ExclusiveAbilityCardDeckPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExclusiveAbilityCardDecks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusiveAbilityCardDeckCountArgs} args - Arguments to filter ExclusiveAbilityCardDecks to count.
     * @example
     * // Count the number of ExclusiveAbilityCardDecks
     * const count = await prisma.exclusiveAbilityCardDeck.count({
     *   where: {
     *     // ... the filter for the ExclusiveAbilityCardDecks we want to count
     *   }
     * })
    **/
    count<T extends ExclusiveAbilityCardDeckCountArgs>(
      args?: Subset<T, ExclusiveAbilityCardDeckCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExclusiveAbilityCardDeckCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExclusiveAbilityCardDeck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusiveAbilityCardDeckAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExclusiveAbilityCardDeckAggregateArgs>(args: Subset<T, ExclusiveAbilityCardDeckAggregateArgs>): Prisma.PrismaPromise<GetExclusiveAbilityCardDeckAggregateType<T>>

    /**
     * Group by ExclusiveAbilityCardDeck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExclusiveAbilityCardDeckGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExclusiveAbilityCardDeckGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExclusiveAbilityCardDeckGroupByArgs['orderBy'] }
        : { orderBy?: ExclusiveAbilityCardDeckGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExclusiveAbilityCardDeckGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExclusiveAbilityCardDeckGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExclusiveAbilityCardDeck model
   */
  readonly fields: ExclusiveAbilityCardDeckFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExclusiveAbilityCardDeck.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExclusiveAbilityCardDeckClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exclusiveAbilityCards<T extends ExclusivesAbilityCardsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExclusivesAbilityCardsDefaultArgs<ExtArgs>>): Prisma__ExclusivesAbilityCardsClient<$Result.GetResult<Prisma.$ExclusivesAbilityCardsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    deck<T extends DeckDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DeckDefaultArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExclusiveAbilityCardDeck model
   */
  interface ExclusiveAbilityCardDeckFieldRefs {
    readonly id: FieldRef<"ExclusiveAbilityCardDeck", 'String'>
    readonly exclusiveAbilityCardsId: FieldRef<"ExclusiveAbilityCardDeck", 'String'>
    readonly deckId: FieldRef<"ExclusiveAbilityCardDeck", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ExclusiveAbilityCardDeck findUnique
   */
  export type ExclusiveAbilityCardDeckFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which ExclusiveAbilityCardDeck to fetch.
     */
    where: ExclusiveAbilityCardDeckWhereUniqueInput
  }

  /**
   * ExclusiveAbilityCardDeck findUniqueOrThrow
   */
  export type ExclusiveAbilityCardDeckFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which ExclusiveAbilityCardDeck to fetch.
     */
    where: ExclusiveAbilityCardDeckWhereUniqueInput
  }

  /**
   * ExclusiveAbilityCardDeck findFirst
   */
  export type ExclusiveAbilityCardDeckFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which ExclusiveAbilityCardDeck to fetch.
     */
    where?: ExclusiveAbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusiveAbilityCardDecks to fetch.
     */
    orderBy?: ExclusiveAbilityCardDeckOrderByWithRelationInput | ExclusiveAbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExclusiveAbilityCardDecks.
     */
    cursor?: ExclusiveAbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusiveAbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusiveAbilityCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExclusiveAbilityCardDecks.
     */
    distinct?: ExclusiveAbilityCardDeckScalarFieldEnum | ExclusiveAbilityCardDeckScalarFieldEnum[]
  }

  /**
   * ExclusiveAbilityCardDeck findFirstOrThrow
   */
  export type ExclusiveAbilityCardDeckFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which ExclusiveAbilityCardDeck to fetch.
     */
    where?: ExclusiveAbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusiveAbilityCardDecks to fetch.
     */
    orderBy?: ExclusiveAbilityCardDeckOrderByWithRelationInput | ExclusiveAbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExclusiveAbilityCardDecks.
     */
    cursor?: ExclusiveAbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusiveAbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusiveAbilityCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExclusiveAbilityCardDecks.
     */
    distinct?: ExclusiveAbilityCardDeckScalarFieldEnum | ExclusiveAbilityCardDeckScalarFieldEnum[]
  }

  /**
   * ExclusiveAbilityCardDeck findMany
   */
  export type ExclusiveAbilityCardDeckFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which ExclusiveAbilityCardDecks to fetch.
     */
    where?: ExclusiveAbilityCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExclusiveAbilityCardDecks to fetch.
     */
    orderBy?: ExclusiveAbilityCardDeckOrderByWithRelationInput | ExclusiveAbilityCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExclusiveAbilityCardDecks.
     */
    cursor?: ExclusiveAbilityCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExclusiveAbilityCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExclusiveAbilityCardDecks.
     */
    skip?: number
    distinct?: ExclusiveAbilityCardDeckScalarFieldEnum | ExclusiveAbilityCardDeckScalarFieldEnum[]
  }

  /**
   * ExclusiveAbilityCardDeck create
   */
  export type ExclusiveAbilityCardDeckCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * The data needed to create a ExclusiveAbilityCardDeck.
     */
    data: XOR<ExclusiveAbilityCardDeckCreateInput, ExclusiveAbilityCardDeckUncheckedCreateInput>
  }

  /**
   * ExclusiveAbilityCardDeck createMany
   */
  export type ExclusiveAbilityCardDeckCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExclusiveAbilityCardDecks.
     */
    data: ExclusiveAbilityCardDeckCreateManyInput | ExclusiveAbilityCardDeckCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExclusiveAbilityCardDeck createManyAndReturn
   */
  export type ExclusiveAbilityCardDeckCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * The data used to create many ExclusiveAbilityCardDecks.
     */
    data: ExclusiveAbilityCardDeckCreateManyInput | ExclusiveAbilityCardDeckCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExclusiveAbilityCardDeck update
   */
  export type ExclusiveAbilityCardDeckUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * The data needed to update a ExclusiveAbilityCardDeck.
     */
    data: XOR<ExclusiveAbilityCardDeckUpdateInput, ExclusiveAbilityCardDeckUncheckedUpdateInput>
    /**
     * Choose, which ExclusiveAbilityCardDeck to update.
     */
    where: ExclusiveAbilityCardDeckWhereUniqueInput
  }

  /**
   * ExclusiveAbilityCardDeck updateMany
   */
  export type ExclusiveAbilityCardDeckUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExclusiveAbilityCardDecks.
     */
    data: XOR<ExclusiveAbilityCardDeckUpdateManyMutationInput, ExclusiveAbilityCardDeckUncheckedUpdateManyInput>
    /**
     * Filter which ExclusiveAbilityCardDecks to update
     */
    where?: ExclusiveAbilityCardDeckWhereInput
    /**
     * Limit how many ExclusiveAbilityCardDecks to update.
     */
    limit?: number
  }

  /**
   * ExclusiveAbilityCardDeck updateManyAndReturn
   */
  export type ExclusiveAbilityCardDeckUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * The data used to update ExclusiveAbilityCardDecks.
     */
    data: XOR<ExclusiveAbilityCardDeckUpdateManyMutationInput, ExclusiveAbilityCardDeckUncheckedUpdateManyInput>
    /**
     * Filter which ExclusiveAbilityCardDecks to update
     */
    where?: ExclusiveAbilityCardDeckWhereInput
    /**
     * Limit how many ExclusiveAbilityCardDecks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExclusiveAbilityCardDeck upsert
   */
  export type ExclusiveAbilityCardDeckUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * The filter to search for the ExclusiveAbilityCardDeck to update in case it exists.
     */
    where: ExclusiveAbilityCardDeckWhereUniqueInput
    /**
     * In case the ExclusiveAbilityCardDeck found by the `where` argument doesn't exist, create a new ExclusiveAbilityCardDeck with this data.
     */
    create: XOR<ExclusiveAbilityCardDeckCreateInput, ExclusiveAbilityCardDeckUncheckedCreateInput>
    /**
     * In case the ExclusiveAbilityCardDeck was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExclusiveAbilityCardDeckUpdateInput, ExclusiveAbilityCardDeckUncheckedUpdateInput>
  }

  /**
   * ExclusiveAbilityCardDeck delete
   */
  export type ExclusiveAbilityCardDeckDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
    /**
     * Filter which ExclusiveAbilityCardDeck to delete.
     */
    where: ExclusiveAbilityCardDeckWhereUniqueInput
  }

  /**
   * ExclusiveAbilityCardDeck deleteMany
   */
  export type ExclusiveAbilityCardDeckDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExclusiveAbilityCardDecks to delete
     */
    where?: ExclusiveAbilityCardDeckWhereInput
    /**
     * Limit how many ExclusiveAbilityCardDecks to delete.
     */
    limit?: number
  }

  /**
   * ExclusiveAbilityCardDeck without action
   */
  export type ExclusiveAbilityCardDeckDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExclusiveAbilityCardDeck
     */
    select?: ExclusiveAbilityCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExclusiveAbilityCardDeck
     */
    omit?: ExclusiveAbilityCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExclusiveAbilityCardDeckInclude<ExtArgs> | null
  }


  /**
   * Model GateCardDeck
   */

  export type AggregateGateCardDeck = {
    _count: GateCardDeckCountAggregateOutputType | null
    _min: GateCardDeckMinAggregateOutputType | null
    _max: GateCardDeckMaxAggregateOutputType | null
  }

  export type GateCardDeckMinAggregateOutputType = {
    id: string | null
    gateCardsId: string | null
    deckId: string | null
  }

  export type GateCardDeckMaxAggregateOutputType = {
    id: string | null
    gateCardsId: string | null
    deckId: string | null
  }

  export type GateCardDeckCountAggregateOutputType = {
    id: number
    gateCardsId: number
    deckId: number
    _all: number
  }


  export type GateCardDeckMinAggregateInputType = {
    id?: true
    gateCardsId?: true
    deckId?: true
  }

  export type GateCardDeckMaxAggregateInputType = {
    id?: true
    gateCardsId?: true
    deckId?: true
  }

  export type GateCardDeckCountAggregateInputType = {
    id?: true
    gateCardsId?: true
    deckId?: true
    _all?: true
  }

  export type GateCardDeckAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GateCardDeck to aggregate.
     */
    where?: GateCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCardDecks to fetch.
     */
    orderBy?: GateCardDeckOrderByWithRelationInput | GateCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GateCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GateCardDecks
    **/
    _count?: true | GateCardDeckCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GateCardDeckMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GateCardDeckMaxAggregateInputType
  }

  export type GetGateCardDeckAggregateType<T extends GateCardDeckAggregateArgs> = {
        [P in keyof T & keyof AggregateGateCardDeck]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGateCardDeck[P]>
      : GetScalarType<T[P], AggregateGateCardDeck[P]>
  }




  export type GateCardDeckGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GateCardDeckWhereInput
    orderBy?: GateCardDeckOrderByWithAggregationInput | GateCardDeckOrderByWithAggregationInput[]
    by: GateCardDeckScalarFieldEnum[] | GateCardDeckScalarFieldEnum
    having?: GateCardDeckScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GateCardDeckCountAggregateInputType | true
    _min?: GateCardDeckMinAggregateInputType
    _max?: GateCardDeckMaxAggregateInputType
  }

  export type GateCardDeckGroupByOutputType = {
    id: string
    gateCardsId: string
    deckId: string
    _count: GateCardDeckCountAggregateOutputType | null
    _min: GateCardDeckMinAggregateOutputType | null
    _max: GateCardDeckMaxAggregateOutputType | null
  }

  type GetGateCardDeckGroupByPayload<T extends GateCardDeckGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GateCardDeckGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GateCardDeckGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GateCardDeckGroupByOutputType[P]>
            : GetScalarType<T[P], GateCardDeckGroupByOutputType[P]>
        }
      >
    >


  export type GateCardDeckSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gateCardsId?: boolean
    deckId?: boolean
    gateCards?: boolean | GateCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gateCardDeck"]>

  export type GateCardDeckSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gateCardsId?: boolean
    deckId?: boolean
    gateCards?: boolean | GateCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gateCardDeck"]>

  export type GateCardDeckSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gateCardsId?: boolean
    deckId?: boolean
    gateCards?: boolean | GateCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gateCardDeck"]>

  export type GateCardDeckSelectScalar = {
    id?: boolean
    gateCardsId?: boolean
    deckId?: boolean
  }

  export type GateCardDeckOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "gateCardsId" | "deckId", ExtArgs["result"]["gateCardDeck"]>
  export type GateCardDeckInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gateCards?: boolean | GateCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }
  export type GateCardDeckIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gateCards?: boolean | GateCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }
  export type GateCardDeckIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gateCards?: boolean | GateCardsDefaultArgs<ExtArgs>
    deck?: boolean | DeckDefaultArgs<ExtArgs>
  }

  export type $GateCardDeckPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GateCardDeck"
    objects: {
      gateCards: Prisma.$GateCardsPayload<ExtArgs>
      deck: Prisma.$DeckPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      gateCardsId: string
      deckId: string
    }, ExtArgs["result"]["gateCardDeck"]>
    composites: {}
  }

  type GateCardDeckGetPayload<S extends boolean | null | undefined | GateCardDeckDefaultArgs> = $Result.GetResult<Prisma.$GateCardDeckPayload, S>

  type GateCardDeckCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GateCardDeckFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GateCardDeckCountAggregateInputType | true
    }

  export interface GateCardDeckDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GateCardDeck'], meta: { name: 'GateCardDeck' } }
    /**
     * Find zero or one GateCardDeck that matches the filter.
     * @param {GateCardDeckFindUniqueArgs} args - Arguments to find a GateCardDeck
     * @example
     * // Get one GateCardDeck
     * const gateCardDeck = await prisma.gateCardDeck.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GateCardDeckFindUniqueArgs>(args: SelectSubset<T, GateCardDeckFindUniqueArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GateCardDeck that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GateCardDeckFindUniqueOrThrowArgs} args - Arguments to find a GateCardDeck
     * @example
     * // Get one GateCardDeck
     * const gateCardDeck = await prisma.gateCardDeck.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GateCardDeckFindUniqueOrThrowArgs>(args: SelectSubset<T, GateCardDeckFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GateCardDeck that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardDeckFindFirstArgs} args - Arguments to find a GateCardDeck
     * @example
     * // Get one GateCardDeck
     * const gateCardDeck = await prisma.gateCardDeck.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GateCardDeckFindFirstArgs>(args?: SelectSubset<T, GateCardDeckFindFirstArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GateCardDeck that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardDeckFindFirstOrThrowArgs} args - Arguments to find a GateCardDeck
     * @example
     * // Get one GateCardDeck
     * const gateCardDeck = await prisma.gateCardDeck.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GateCardDeckFindFirstOrThrowArgs>(args?: SelectSubset<T, GateCardDeckFindFirstOrThrowArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GateCardDecks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardDeckFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GateCardDecks
     * const gateCardDecks = await prisma.gateCardDeck.findMany()
     * 
     * // Get first 10 GateCardDecks
     * const gateCardDecks = await prisma.gateCardDeck.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gateCardDeckWithIdOnly = await prisma.gateCardDeck.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GateCardDeckFindManyArgs>(args?: SelectSubset<T, GateCardDeckFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GateCardDeck.
     * @param {GateCardDeckCreateArgs} args - Arguments to create a GateCardDeck.
     * @example
     * // Create one GateCardDeck
     * const GateCardDeck = await prisma.gateCardDeck.create({
     *   data: {
     *     // ... data to create a GateCardDeck
     *   }
     * })
     * 
     */
    create<T extends GateCardDeckCreateArgs>(args: SelectSubset<T, GateCardDeckCreateArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GateCardDecks.
     * @param {GateCardDeckCreateManyArgs} args - Arguments to create many GateCardDecks.
     * @example
     * // Create many GateCardDecks
     * const gateCardDeck = await prisma.gateCardDeck.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GateCardDeckCreateManyArgs>(args?: SelectSubset<T, GateCardDeckCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GateCardDecks and returns the data saved in the database.
     * @param {GateCardDeckCreateManyAndReturnArgs} args - Arguments to create many GateCardDecks.
     * @example
     * // Create many GateCardDecks
     * const gateCardDeck = await prisma.gateCardDeck.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GateCardDecks and only return the `id`
     * const gateCardDeckWithIdOnly = await prisma.gateCardDeck.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GateCardDeckCreateManyAndReturnArgs>(args?: SelectSubset<T, GateCardDeckCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GateCardDeck.
     * @param {GateCardDeckDeleteArgs} args - Arguments to delete one GateCardDeck.
     * @example
     * // Delete one GateCardDeck
     * const GateCardDeck = await prisma.gateCardDeck.delete({
     *   where: {
     *     // ... filter to delete one GateCardDeck
     *   }
     * })
     * 
     */
    delete<T extends GateCardDeckDeleteArgs>(args: SelectSubset<T, GateCardDeckDeleteArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GateCardDeck.
     * @param {GateCardDeckUpdateArgs} args - Arguments to update one GateCardDeck.
     * @example
     * // Update one GateCardDeck
     * const gateCardDeck = await prisma.gateCardDeck.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GateCardDeckUpdateArgs>(args: SelectSubset<T, GateCardDeckUpdateArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GateCardDecks.
     * @param {GateCardDeckDeleteManyArgs} args - Arguments to filter GateCardDecks to delete.
     * @example
     * // Delete a few GateCardDecks
     * const { count } = await prisma.gateCardDeck.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GateCardDeckDeleteManyArgs>(args?: SelectSubset<T, GateCardDeckDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GateCardDecks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardDeckUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GateCardDecks
     * const gateCardDeck = await prisma.gateCardDeck.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GateCardDeckUpdateManyArgs>(args: SelectSubset<T, GateCardDeckUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GateCardDecks and returns the data updated in the database.
     * @param {GateCardDeckUpdateManyAndReturnArgs} args - Arguments to update many GateCardDecks.
     * @example
     * // Update many GateCardDecks
     * const gateCardDeck = await prisma.gateCardDeck.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GateCardDecks and only return the `id`
     * const gateCardDeckWithIdOnly = await prisma.gateCardDeck.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GateCardDeckUpdateManyAndReturnArgs>(args: SelectSubset<T, GateCardDeckUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GateCardDeck.
     * @param {GateCardDeckUpsertArgs} args - Arguments to update or create a GateCardDeck.
     * @example
     * // Update or create a GateCardDeck
     * const gateCardDeck = await prisma.gateCardDeck.upsert({
     *   create: {
     *     // ... data to create a GateCardDeck
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GateCardDeck we want to update
     *   }
     * })
     */
    upsert<T extends GateCardDeckUpsertArgs>(args: SelectSubset<T, GateCardDeckUpsertArgs<ExtArgs>>): Prisma__GateCardDeckClient<$Result.GetResult<Prisma.$GateCardDeckPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GateCardDecks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardDeckCountArgs} args - Arguments to filter GateCardDecks to count.
     * @example
     * // Count the number of GateCardDecks
     * const count = await prisma.gateCardDeck.count({
     *   where: {
     *     // ... the filter for the GateCardDecks we want to count
     *   }
     * })
    **/
    count<T extends GateCardDeckCountArgs>(
      args?: Subset<T, GateCardDeckCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GateCardDeckCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GateCardDeck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardDeckAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GateCardDeckAggregateArgs>(args: Subset<T, GateCardDeckAggregateArgs>): Prisma.PrismaPromise<GetGateCardDeckAggregateType<T>>

    /**
     * Group by GateCardDeck.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GateCardDeckGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GateCardDeckGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GateCardDeckGroupByArgs['orderBy'] }
        : { orderBy?: GateCardDeckGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GateCardDeckGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGateCardDeckGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GateCardDeck model
   */
  readonly fields: GateCardDeckFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GateCardDeck.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GateCardDeckClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    gateCards<T extends GateCardsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GateCardsDefaultArgs<ExtArgs>>): Prisma__GateCardsClient<$Result.GetResult<Prisma.$GateCardsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    deck<T extends DeckDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DeckDefaultArgs<ExtArgs>>): Prisma__DeckClient<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GateCardDeck model
   */
  interface GateCardDeckFieldRefs {
    readonly id: FieldRef<"GateCardDeck", 'String'>
    readonly gateCardsId: FieldRef<"GateCardDeck", 'String'>
    readonly deckId: FieldRef<"GateCardDeck", 'String'>
  }
    

  // Custom InputTypes
  /**
   * GateCardDeck findUnique
   */
  export type GateCardDeckFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which GateCardDeck to fetch.
     */
    where: GateCardDeckWhereUniqueInput
  }

  /**
   * GateCardDeck findUniqueOrThrow
   */
  export type GateCardDeckFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which GateCardDeck to fetch.
     */
    where: GateCardDeckWhereUniqueInput
  }

  /**
   * GateCardDeck findFirst
   */
  export type GateCardDeckFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which GateCardDeck to fetch.
     */
    where?: GateCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCardDecks to fetch.
     */
    orderBy?: GateCardDeckOrderByWithRelationInput | GateCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GateCardDecks.
     */
    cursor?: GateCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GateCardDecks.
     */
    distinct?: GateCardDeckScalarFieldEnum | GateCardDeckScalarFieldEnum[]
  }

  /**
   * GateCardDeck findFirstOrThrow
   */
  export type GateCardDeckFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which GateCardDeck to fetch.
     */
    where?: GateCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCardDecks to fetch.
     */
    orderBy?: GateCardDeckOrderByWithRelationInput | GateCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GateCardDecks.
     */
    cursor?: GateCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCardDecks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GateCardDecks.
     */
    distinct?: GateCardDeckScalarFieldEnum | GateCardDeckScalarFieldEnum[]
  }

  /**
   * GateCardDeck findMany
   */
  export type GateCardDeckFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * Filter, which GateCardDecks to fetch.
     */
    where?: GateCardDeckWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GateCardDecks to fetch.
     */
    orderBy?: GateCardDeckOrderByWithRelationInput | GateCardDeckOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GateCardDecks.
     */
    cursor?: GateCardDeckWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GateCardDecks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GateCardDecks.
     */
    skip?: number
    distinct?: GateCardDeckScalarFieldEnum | GateCardDeckScalarFieldEnum[]
  }

  /**
   * GateCardDeck create
   */
  export type GateCardDeckCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * The data needed to create a GateCardDeck.
     */
    data: XOR<GateCardDeckCreateInput, GateCardDeckUncheckedCreateInput>
  }

  /**
   * GateCardDeck createMany
   */
  export type GateCardDeckCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GateCardDecks.
     */
    data: GateCardDeckCreateManyInput | GateCardDeckCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GateCardDeck createManyAndReturn
   */
  export type GateCardDeckCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * The data used to create many GateCardDecks.
     */
    data: GateCardDeckCreateManyInput | GateCardDeckCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GateCardDeck update
   */
  export type GateCardDeckUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * The data needed to update a GateCardDeck.
     */
    data: XOR<GateCardDeckUpdateInput, GateCardDeckUncheckedUpdateInput>
    /**
     * Choose, which GateCardDeck to update.
     */
    where: GateCardDeckWhereUniqueInput
  }

  /**
   * GateCardDeck updateMany
   */
  export type GateCardDeckUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GateCardDecks.
     */
    data: XOR<GateCardDeckUpdateManyMutationInput, GateCardDeckUncheckedUpdateManyInput>
    /**
     * Filter which GateCardDecks to update
     */
    where?: GateCardDeckWhereInput
    /**
     * Limit how many GateCardDecks to update.
     */
    limit?: number
  }

  /**
   * GateCardDeck updateManyAndReturn
   */
  export type GateCardDeckUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * The data used to update GateCardDecks.
     */
    data: XOR<GateCardDeckUpdateManyMutationInput, GateCardDeckUncheckedUpdateManyInput>
    /**
     * Filter which GateCardDecks to update
     */
    where?: GateCardDeckWhereInput
    /**
     * Limit how many GateCardDecks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GateCardDeck upsert
   */
  export type GateCardDeckUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * The filter to search for the GateCardDeck to update in case it exists.
     */
    where: GateCardDeckWhereUniqueInput
    /**
     * In case the GateCardDeck found by the `where` argument doesn't exist, create a new GateCardDeck with this data.
     */
    create: XOR<GateCardDeckCreateInput, GateCardDeckUncheckedCreateInput>
    /**
     * In case the GateCardDeck was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GateCardDeckUpdateInput, GateCardDeckUncheckedUpdateInput>
  }

  /**
   * GateCardDeck delete
   */
  export type GateCardDeckDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
    /**
     * Filter which GateCardDeck to delete.
     */
    where: GateCardDeckWhereUniqueInput
  }

  /**
   * GateCardDeck deleteMany
   */
  export type GateCardDeckDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GateCardDecks to delete
     */
    where?: GateCardDeckWhereInput
    /**
     * Limit how many GateCardDecks to delete.
     */
    limit?: number
  }

  /**
   * GateCardDeck without action
   */
  export type GateCardDeckDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GateCardDeck
     */
    select?: GateCardDeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GateCardDeck
     */
    omit?: GateCardDeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GateCardDeckInclude<ExtArgs> | null
  }


  /**
   * Model Room
   */

  export type AggregateRoom = {
    _count: RoomCountAggregateOutputType | null
    _min: RoomMinAggregateOutputType | null
    _max: RoomMaxAggregateOutputType | null
  }

  export type RoomMinAggregateOutputType = {
    id: string | null
    finished: boolean | null
    winnerId: string | null
  }

  export type RoomMaxAggregateOutputType = {
    id: string | null
    finished: boolean | null
    winnerId: string | null
  }

  export type RoomCountAggregateOutputType = {
    id: number
    finished: number
    winnerId: number
    _all: number
  }


  export type RoomMinAggregateInputType = {
    id?: true
    finished?: true
    winnerId?: true
  }

  export type RoomMaxAggregateInputType = {
    id?: true
    finished?: true
    winnerId?: true
  }

  export type RoomCountAggregateInputType = {
    id?: true
    finished?: true
    winnerId?: true
    _all?: true
  }

  export type RoomAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Room to aggregate.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Rooms
    **/
    _count?: true | RoomCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoomMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoomMaxAggregateInputType
  }

  export type GetRoomAggregateType<T extends RoomAggregateArgs> = {
        [P in keyof T & keyof AggregateRoom]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoom[P]>
      : GetScalarType<T[P], AggregateRoom[P]>
  }




  export type RoomGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomWhereInput
    orderBy?: RoomOrderByWithAggregationInput | RoomOrderByWithAggregationInput[]
    by: RoomScalarFieldEnum[] | RoomScalarFieldEnum
    having?: RoomScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoomCountAggregateInputType | true
    _min?: RoomMinAggregateInputType
    _max?: RoomMaxAggregateInputType
  }

  export type RoomGroupByOutputType = {
    id: string
    finished: boolean
    winnerId: string | null
    _count: RoomCountAggregateOutputType | null
    _min: RoomMinAggregateOutputType | null
    _max: RoomMaxAggregateOutputType | null
  }

  type GetRoomGroupByPayload<T extends RoomGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoomGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoomGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoomGroupByOutputType[P]>
            : GetScalarType<T[P], RoomGroupByOutputType[P]>
        }
      >
    >


  export type RoomSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    finished?: boolean
    winnerId?: boolean
    players?: boolean | Room$playersArgs<ExtArgs>
    decks?: boolean | Room$decksArgs<ExtArgs>
    winner?: boolean | Room$winnerArgs<ExtArgs>
    _count?: boolean | RoomCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["room"]>

  export type RoomSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    finished?: boolean
    winnerId?: boolean
    winner?: boolean | Room$winnerArgs<ExtArgs>
  }, ExtArgs["result"]["room"]>

  export type RoomSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    finished?: boolean
    winnerId?: boolean
    winner?: boolean | Room$winnerArgs<ExtArgs>
  }, ExtArgs["result"]["room"]>

  export type RoomSelectScalar = {
    id?: boolean
    finished?: boolean
    winnerId?: boolean
  }

  export type RoomOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "finished" | "winnerId", ExtArgs["result"]["room"]>
  export type RoomInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    players?: boolean | Room$playersArgs<ExtArgs>
    decks?: boolean | Room$decksArgs<ExtArgs>
    winner?: boolean | Room$winnerArgs<ExtArgs>
    _count?: boolean | RoomCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoomIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    winner?: boolean | Room$winnerArgs<ExtArgs>
  }
  export type RoomIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    winner?: boolean | Room$winnerArgs<ExtArgs>
  }

  export type $RoomPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Room"
    objects: {
      players: Prisma.$UserPayload<ExtArgs>[]
      decks: Prisma.$DeckPayload<ExtArgs>[]
      winner: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      finished: boolean
      winnerId: string | null
    }, ExtArgs["result"]["room"]>
    composites: {}
  }

  type RoomGetPayload<S extends boolean | null | undefined | RoomDefaultArgs> = $Result.GetResult<Prisma.$RoomPayload, S>

  type RoomCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoomCountAggregateInputType | true
    }

  export interface RoomDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Room'], meta: { name: 'Room' } }
    /**
     * Find zero or one Room that matches the filter.
     * @param {RoomFindUniqueArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoomFindUniqueArgs>(args: SelectSubset<T, RoomFindUniqueArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Room that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoomFindUniqueOrThrowArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoomFindUniqueOrThrowArgs>(args: SelectSubset<T, RoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Room that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomFindFirstArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoomFindFirstArgs>(args?: SelectSubset<T, RoomFindFirstArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Room that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomFindFirstOrThrowArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoomFindFirstOrThrowArgs>(args?: SelectSubset<T, RoomFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rooms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rooms
     * const rooms = await prisma.room.findMany()
     * 
     * // Get first 10 Rooms
     * const rooms = await prisma.room.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roomWithIdOnly = await prisma.room.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoomFindManyArgs>(args?: SelectSubset<T, RoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Room.
     * @param {RoomCreateArgs} args - Arguments to create a Room.
     * @example
     * // Create one Room
     * const Room = await prisma.room.create({
     *   data: {
     *     // ... data to create a Room
     *   }
     * })
     * 
     */
    create<T extends RoomCreateArgs>(args: SelectSubset<T, RoomCreateArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rooms.
     * @param {RoomCreateManyArgs} args - Arguments to create many Rooms.
     * @example
     * // Create many Rooms
     * const room = await prisma.room.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoomCreateManyArgs>(args?: SelectSubset<T, RoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Rooms and returns the data saved in the database.
     * @param {RoomCreateManyAndReturnArgs} args - Arguments to create many Rooms.
     * @example
     * // Create many Rooms
     * const room = await prisma.room.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Rooms and only return the `id`
     * const roomWithIdOnly = await prisma.room.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoomCreateManyAndReturnArgs>(args?: SelectSubset<T, RoomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Room.
     * @param {RoomDeleteArgs} args - Arguments to delete one Room.
     * @example
     * // Delete one Room
     * const Room = await prisma.room.delete({
     *   where: {
     *     // ... filter to delete one Room
     *   }
     * })
     * 
     */
    delete<T extends RoomDeleteArgs>(args: SelectSubset<T, RoomDeleteArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Room.
     * @param {RoomUpdateArgs} args - Arguments to update one Room.
     * @example
     * // Update one Room
     * const room = await prisma.room.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoomUpdateArgs>(args: SelectSubset<T, RoomUpdateArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rooms.
     * @param {RoomDeleteManyArgs} args - Arguments to filter Rooms to delete.
     * @example
     * // Delete a few Rooms
     * const { count } = await prisma.room.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoomDeleteManyArgs>(args?: SelectSubset<T, RoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rooms
     * const room = await prisma.room.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoomUpdateManyArgs>(args: SelectSubset<T, RoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rooms and returns the data updated in the database.
     * @param {RoomUpdateManyAndReturnArgs} args - Arguments to update many Rooms.
     * @example
     * // Update many Rooms
     * const room = await prisma.room.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Rooms and only return the `id`
     * const roomWithIdOnly = await prisma.room.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RoomUpdateManyAndReturnArgs>(args: SelectSubset<T, RoomUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Room.
     * @param {RoomUpsertArgs} args - Arguments to update or create a Room.
     * @example
     * // Update or create a Room
     * const room = await prisma.room.upsert({
     *   create: {
     *     // ... data to create a Room
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Room we want to update
     *   }
     * })
     */
    upsert<T extends RoomUpsertArgs>(args: SelectSubset<T, RoomUpsertArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomCountArgs} args - Arguments to filter Rooms to count.
     * @example
     * // Count the number of Rooms
     * const count = await prisma.room.count({
     *   where: {
     *     // ... the filter for the Rooms we want to count
     *   }
     * })
    **/
    count<T extends RoomCountArgs>(
      args?: Subset<T, RoomCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoomCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Room.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RoomAggregateArgs>(args: Subset<T, RoomAggregateArgs>): Prisma.PrismaPromise<GetRoomAggregateType<T>>

    /**
     * Group by Room.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RoomGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoomGroupByArgs['orderBy'] }
        : { orderBy?: RoomGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Room model
   */
  readonly fields: RoomFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Room.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoomClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    players<T extends Room$playersArgs<ExtArgs> = {}>(args?: Subset<T, Room$playersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    decks<T extends Room$decksArgs<ExtArgs> = {}>(args?: Subset<T, Room$decksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DeckPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    winner<T extends Room$winnerArgs<ExtArgs> = {}>(args?: Subset<T, Room$winnerArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Room model
   */
  interface RoomFieldRefs {
    readonly id: FieldRef<"Room", 'String'>
    readonly finished: FieldRef<"Room", 'Boolean'>
    readonly winnerId: FieldRef<"Room", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Room findUnique
   */
  export type RoomFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room findUniqueOrThrow
   */
  export type RoomFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room findFirst
   */
  export type RoomFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rooms.
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rooms.
     */
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * Room findFirstOrThrow
   */
  export type RoomFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rooms.
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rooms.
     */
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * Room findMany
   */
  export type RoomFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Rooms to fetch.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Rooms.
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * Room create
   */
  export type RoomCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * The data needed to create a Room.
     */
    data?: XOR<RoomCreateInput, RoomUncheckedCreateInput>
  }

  /**
   * Room createMany
   */
  export type RoomCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rooms.
     */
    data: RoomCreateManyInput | RoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Room createManyAndReturn
   */
  export type RoomCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * The data used to create many Rooms.
     */
    data: RoomCreateManyInput | RoomCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Room update
   */
  export type RoomUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * The data needed to update a Room.
     */
    data: XOR<RoomUpdateInput, RoomUncheckedUpdateInput>
    /**
     * Choose, which Room to update.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room updateMany
   */
  export type RoomUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Rooms.
     */
    data: XOR<RoomUpdateManyMutationInput, RoomUncheckedUpdateManyInput>
    /**
     * Filter which Rooms to update
     */
    where?: RoomWhereInput
    /**
     * Limit how many Rooms to update.
     */
    limit?: number
  }

  /**
   * Room updateManyAndReturn
   */
  export type RoomUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * The data used to update Rooms.
     */
    data: XOR<RoomUpdateManyMutationInput, RoomUncheckedUpdateManyInput>
    /**
     * Filter which Rooms to update
     */
    where?: RoomWhereInput
    /**
     * Limit how many Rooms to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Room upsert
   */
  export type RoomUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * The filter to search for the Room to update in case it exists.
     */
    where: RoomWhereUniqueInput
    /**
     * In case the Room found by the `where` argument doesn't exist, create a new Room with this data.
     */
    create: XOR<RoomCreateInput, RoomUncheckedCreateInput>
    /**
     * In case the Room was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoomUpdateInput, RoomUncheckedUpdateInput>
  }

  /**
   * Room delete
   */
  export type RoomDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter which Room to delete.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room deleteMany
   */
  export type RoomDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rooms to delete
     */
    where?: RoomWhereInput
    /**
     * Limit how many Rooms to delete.
     */
    limit?: number
  }

  /**
   * Room.players
   */
  export type Room$playersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Room.decks
   */
  export type Room$decksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Deck
     */
    select?: DeckSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Deck
     */
    omit?: DeckOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DeckInclude<ExtArgs> | null
    where?: DeckWhereInput
    orderBy?: DeckOrderByWithRelationInput | DeckOrderByWithRelationInput[]
    cursor?: DeckWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DeckScalarFieldEnum | DeckScalarFieldEnum[]
  }

  /**
   * Room.winner
   */
  export type Room$winnerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Room without action
   */
  export type RoomDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    emailVerified: 'emailVerified',
    image: 'image',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    role: 'role',
    username: 'username',
    displayUsername: 'displayUsername'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    expiresAt: 'expiresAt',
    token: 'token',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    userId: 'userId'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const AccountScalarFieldEnum: {
    id: 'id',
    accountId: 'accountId',
    providerId: 'providerId',
    userId: 'userId',
    accessToken: 'accessToken',
    refreshToken: 'refreshToken',
    idToken: 'idToken',
    accessTokenExpiresAt: 'accessTokenExpiresAt',
    refreshTokenExpiresAt: 'refreshTokenExpiresAt',
    scope: 'scope',
    password: 'password',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum]


  export const VerificationScalarFieldEnum: {
    id: 'id',
    identifier: 'identifier',
    value: 'value',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type VerificationScalarFieldEnum = (typeof VerificationScalarFieldEnum)[keyof typeof VerificationScalarFieldEnum]


  export const BakuganScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    attribut: 'attribut',
    niveauDePuissance: 'niveauDePuissance',
    image: 'image',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deckId: 'deckId'
  };

  export type BakuganScalarFieldEnum = (typeof BakuganScalarFieldEnum)[keyof typeof BakuganScalarFieldEnum]


  export const AbilityCardScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    description: 'description',
    maxPerDeck: 'maxPerDeck',
    key: 'key',
    attributs: 'attributs',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AbilityCardScalarFieldEnum = (typeof AbilityCardScalarFieldEnum)[keyof typeof AbilityCardScalarFieldEnum]


  export const ExclusivesAbilityCardsScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    description: 'description',
    maxPerDeck: 'maxPerDeck',
    key: 'key',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ExclusivesAbilityCardsScalarFieldEnum = (typeof ExclusivesAbilityCardsScalarFieldEnum)[keyof typeof ExclusivesAbilityCardsScalarFieldEnum]


  export const GateCardsScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    description: 'description',
    maxPerDeck: 'maxPerDeck',
    key: 'key',
    deckId: 'deckId'
  };

  export type GateCardsScalarFieldEnum = (typeof GateCardsScalarFieldEnum)[keyof typeof GateCardsScalarFieldEnum]


  export const DeckScalarFieldEnum: {
    id: 'id',
    name: 'name',
    userId: 'userId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    roomId: 'roomId'
  };

  export type DeckScalarFieldEnum = (typeof DeckScalarFieldEnum)[keyof typeof DeckScalarFieldEnum]


  export const AbilityCardDeckScalarFieldEnum: {
    id: 'id',
    abilityCardId: 'abilityCardId',
    deckId: 'deckId'
  };

  export type AbilityCardDeckScalarFieldEnum = (typeof AbilityCardDeckScalarFieldEnum)[keyof typeof AbilityCardDeckScalarFieldEnum]


  export const ExclusiveAbilityCardDeckScalarFieldEnum: {
    id: 'id',
    exclusiveAbilityCardsId: 'exclusiveAbilityCardsId',
    deckId: 'deckId'
  };

  export type ExclusiveAbilityCardDeckScalarFieldEnum = (typeof ExclusiveAbilityCardDeckScalarFieldEnum)[keyof typeof ExclusiveAbilityCardDeckScalarFieldEnum]


  export const GateCardDeckScalarFieldEnum: {
    id: 'id',
    gateCardsId: 'gateCardsId',
    deckId: 'deckId'
  };

  export type GateCardDeckScalarFieldEnum = (typeof GateCardDeckScalarFieldEnum)[keyof typeof GateCardDeckScalarFieldEnum]


  export const RoomScalarFieldEnum: {
    id: 'id',
    finished: 'finished',
    winnerId: 'winnerId'
  };

  export type RoomScalarFieldEnum = (typeof RoomScalarFieldEnum)[keyof typeof RoomScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Roles'
   */
  export type EnumRolesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Roles'>
    


  /**
   * Reference to a field of type 'Roles[]'
   */
  export type ListEnumRolesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Roles[]'>
    


  /**
   * Reference to a field of type 'Attribut'
   */
  export type EnumAttributFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Attribut'>
    


  /**
   * Reference to a field of type 'Attribut[]'
   */
  export type ListEnumAttributFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Attribut[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    emailVerified?: BoolFilter<"User"> | boolean
    image?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    role?: EnumRolesFilter<"User"> | $Enums.Roles
    username?: StringNullableFilter<"User"> | string | null
    displayUsername?: StringNullableFilter<"User"> | string | null
    sessions?: SessionListRelationFilter
    accounts?: AccountListRelationFilter
    Deck?: DeckListRelationFilter
    Rooms?: RoomListRelationFilter
    victories?: RoomListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    role?: SortOrder
    username?: SortOrderInput | SortOrder
    displayUsername?: SortOrderInput | SortOrder
    sessions?: SessionOrderByRelationAggregateInput
    accounts?: AccountOrderByRelationAggregateInput
    Deck?: DeckOrderByRelationAggregateInput
    Rooms?: RoomOrderByRelationAggregateInput
    victories?: RoomOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    username?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    emailVerified?: BoolFilter<"User"> | boolean
    image?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    role?: EnumRolesFilter<"User"> | $Enums.Roles
    displayUsername?: StringNullableFilter<"User"> | string | null
    sessions?: SessionListRelationFilter
    accounts?: AccountListRelationFilter
    Deck?: DeckListRelationFilter
    Rooms?: RoomListRelationFilter
    victories?: RoomListRelationFilter
  }, "id" | "email" | "username">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    role?: SortOrder
    username?: SortOrderInput | SortOrder
    displayUsername?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    emailVerified?: BoolWithAggregatesFilter<"User"> | boolean
    image?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    role?: EnumRolesWithAggregatesFilter<"User"> | $Enums.Roles
    username?: StringNullableWithAggregatesFilter<"User"> | string | null
    displayUsername?: StringNullableWithAggregatesFilter<"User"> | string | null
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    token?: StringFilter<"Session"> | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
    updatedAt?: DateTimeFilter<"Session"> | Date | string
    ipAddress?: StringNullableFilter<"Session"> | string | null
    userAgent?: StringNullableFilter<"Session"> | string | null
    userId?: StringFilter<"Session"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    expiresAt?: SortOrder
    token?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    userId?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    token?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
    updatedAt?: DateTimeFilter<"Session"> | Date | string
    ipAddress?: StringNullableFilter<"Session"> | string | null
    userAgent?: StringNullableFilter<"Session"> | string | null
    userId?: StringFilter<"Session"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "token">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    expiresAt?: SortOrder
    token?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    userId?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"Session"> | Date | string
    token?: StringWithAggregatesFilter<"Session"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Session"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Session"> | Date | string
    ipAddress?: StringNullableWithAggregatesFilter<"Session"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"Session"> | string | null
    userId?: StringWithAggregatesFilter<"Session"> | string
  }

  export type AccountWhereInput = {
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    id?: StringFilter<"Account"> | string
    accountId?: StringFilter<"Account"> | string
    providerId?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    accessToken?: StringNullableFilter<"Account"> | string | null
    refreshToken?: StringNullableFilter<"Account"> | string | null
    idToken?: StringNullableFilter<"Account"> | string | null
    accessTokenExpiresAt?: DateTimeNullableFilter<"Account"> | Date | string | null
    refreshTokenExpiresAt?: DateTimeNullableFilter<"Account"> | Date | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    password?: StringNullableFilter<"Account"> | string | null
    createdAt?: DateTimeFilter<"Account"> | Date | string
    updatedAt?: DateTimeFilter<"Account"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type AccountOrderByWithRelationInput = {
    id?: SortOrder
    accountId?: SortOrder
    providerId?: SortOrder
    userId?: SortOrder
    accessToken?: SortOrderInput | SortOrder
    refreshToken?: SortOrderInput | SortOrder
    idToken?: SortOrderInput | SortOrder
    accessTokenExpiresAt?: SortOrderInput | SortOrder
    refreshTokenExpiresAt?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    accountId?: StringFilter<"Account"> | string
    providerId?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    accessToken?: StringNullableFilter<"Account"> | string | null
    refreshToken?: StringNullableFilter<"Account"> | string | null
    idToken?: StringNullableFilter<"Account"> | string | null
    accessTokenExpiresAt?: DateTimeNullableFilter<"Account"> | Date | string | null
    refreshTokenExpiresAt?: DateTimeNullableFilter<"Account"> | Date | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    password?: StringNullableFilter<"Account"> | string | null
    createdAt?: DateTimeFilter<"Account"> | Date | string
    updatedAt?: DateTimeFilter<"Account"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type AccountOrderByWithAggregationInput = {
    id?: SortOrder
    accountId?: SortOrder
    providerId?: SortOrder
    userId?: SortOrder
    accessToken?: SortOrderInput | SortOrder
    refreshToken?: SortOrderInput | SortOrder
    idToken?: SortOrderInput | SortOrder
    accessTokenExpiresAt?: SortOrderInput | SortOrder
    refreshTokenExpiresAt?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AccountCountOrderByAggregateInput
    _max?: AccountMaxOrderByAggregateInput
    _min?: AccountMinOrderByAggregateInput
  }

  export type AccountScalarWhereWithAggregatesInput = {
    AND?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    OR?: AccountScalarWhereWithAggregatesInput[]
    NOT?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Account"> | string
    accountId?: StringWithAggregatesFilter<"Account"> | string
    providerId?: StringWithAggregatesFilter<"Account"> | string
    userId?: StringWithAggregatesFilter<"Account"> | string
    accessToken?: StringNullableWithAggregatesFilter<"Account"> | string | null
    refreshToken?: StringNullableWithAggregatesFilter<"Account"> | string | null
    idToken?: StringNullableWithAggregatesFilter<"Account"> | string | null
    accessTokenExpiresAt?: DateTimeNullableWithAggregatesFilter<"Account"> | Date | string | null
    refreshTokenExpiresAt?: DateTimeNullableWithAggregatesFilter<"Account"> | Date | string | null
    scope?: StringNullableWithAggregatesFilter<"Account"> | string | null
    password?: StringNullableWithAggregatesFilter<"Account"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Account"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Account"> | Date | string
  }

  export type VerificationWhereInput = {
    AND?: VerificationWhereInput | VerificationWhereInput[]
    OR?: VerificationWhereInput[]
    NOT?: VerificationWhereInput | VerificationWhereInput[]
    id?: StringFilter<"Verification"> | string
    identifier?: StringFilter<"Verification"> | string
    value?: StringFilter<"Verification"> | string
    expiresAt?: DateTimeFilter<"Verification"> | Date | string
    createdAt?: DateTimeNullableFilter<"Verification"> | Date | string | null
    updatedAt?: DateTimeNullableFilter<"Verification"> | Date | string | null
  }

  export type VerificationOrderByWithRelationInput = {
    id?: SortOrder
    identifier?: SortOrder
    value?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
  }

  export type VerificationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VerificationWhereInput | VerificationWhereInput[]
    OR?: VerificationWhereInput[]
    NOT?: VerificationWhereInput | VerificationWhereInput[]
    identifier?: StringFilter<"Verification"> | string
    value?: StringFilter<"Verification"> | string
    expiresAt?: DateTimeFilter<"Verification"> | Date | string
    createdAt?: DateTimeNullableFilter<"Verification"> | Date | string | null
    updatedAt?: DateTimeNullableFilter<"Verification"> | Date | string | null
  }, "id">

  export type VerificationOrderByWithAggregationInput = {
    id?: SortOrder
    identifier?: SortOrder
    value?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrderInput | SortOrder
    _count?: VerificationCountOrderByAggregateInput
    _max?: VerificationMaxOrderByAggregateInput
    _min?: VerificationMinOrderByAggregateInput
  }

  export type VerificationScalarWhereWithAggregatesInput = {
    AND?: VerificationScalarWhereWithAggregatesInput | VerificationScalarWhereWithAggregatesInput[]
    OR?: VerificationScalarWhereWithAggregatesInput[]
    NOT?: VerificationScalarWhereWithAggregatesInput | VerificationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Verification"> | string
    identifier?: StringWithAggregatesFilter<"Verification"> | string
    value?: StringWithAggregatesFilter<"Verification"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"Verification"> | Date | string
    createdAt?: DateTimeNullableWithAggregatesFilter<"Verification"> | Date | string | null
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Verification"> | Date | string | null
  }

  export type BakuganWhereInput = {
    AND?: BakuganWhereInput | BakuganWhereInput[]
    OR?: BakuganWhereInput[]
    NOT?: BakuganWhereInput | BakuganWhereInput[]
    id?: StringFilter<"Bakugan"> | string
    nom?: StringFilter<"Bakugan"> | string
    attribut?: EnumAttributFilter<"Bakugan"> | $Enums.Attribut
    niveauDePuissance?: IntFilter<"Bakugan"> | number
    image?: StringFilter<"Bakugan"> | string
    createdAt?: DateTimeFilter<"Bakugan"> | Date | string
    updatedAt?: DateTimeFilter<"Bakugan"> | Date | string
    deckId?: StringNullableFilter<"Bakugan"> | string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsListRelationFilter
    Deck?: DeckListRelationFilter
  }

  export type BakuganOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    attribut?: SortOrder
    niveauDePuissance?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deckId?: SortOrderInput | SortOrder
    ExclusivesAbilityCards?: ExclusivesAbilityCardsOrderByRelationAggregateInput
    Deck?: DeckOrderByRelationAggregateInput
  }

  export type BakuganWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nom_attribut?: BakuganNomAttributCompoundUniqueInput
    AND?: BakuganWhereInput | BakuganWhereInput[]
    OR?: BakuganWhereInput[]
    NOT?: BakuganWhereInput | BakuganWhereInput[]
    nom?: StringFilter<"Bakugan"> | string
    attribut?: EnumAttributFilter<"Bakugan"> | $Enums.Attribut
    niveauDePuissance?: IntFilter<"Bakugan"> | number
    image?: StringFilter<"Bakugan"> | string
    createdAt?: DateTimeFilter<"Bakugan"> | Date | string
    updatedAt?: DateTimeFilter<"Bakugan"> | Date | string
    deckId?: StringNullableFilter<"Bakugan"> | string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsListRelationFilter
    Deck?: DeckListRelationFilter
  }, "id" | "nom_attribut">

  export type BakuganOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    attribut?: SortOrder
    niveauDePuissance?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deckId?: SortOrderInput | SortOrder
    _count?: BakuganCountOrderByAggregateInput
    _avg?: BakuganAvgOrderByAggregateInput
    _max?: BakuganMaxOrderByAggregateInput
    _min?: BakuganMinOrderByAggregateInput
    _sum?: BakuganSumOrderByAggregateInput
  }

  export type BakuganScalarWhereWithAggregatesInput = {
    AND?: BakuganScalarWhereWithAggregatesInput | BakuganScalarWhereWithAggregatesInput[]
    OR?: BakuganScalarWhereWithAggregatesInput[]
    NOT?: BakuganScalarWhereWithAggregatesInput | BakuganScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Bakugan"> | string
    nom?: StringWithAggregatesFilter<"Bakugan"> | string
    attribut?: EnumAttributWithAggregatesFilter<"Bakugan"> | $Enums.Attribut
    niveauDePuissance?: IntWithAggregatesFilter<"Bakugan"> | number
    image?: StringWithAggregatesFilter<"Bakugan"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Bakugan"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Bakugan"> | Date | string
    deckId?: StringNullableWithAggregatesFilter<"Bakugan"> | string | null
  }

  export type AbilityCardWhereInput = {
    AND?: AbilityCardWhereInput | AbilityCardWhereInput[]
    OR?: AbilityCardWhereInput[]
    NOT?: AbilityCardWhereInput | AbilityCardWhereInput[]
    id?: StringFilter<"AbilityCard"> | string
    nom?: StringFilter<"AbilityCard"> | string
    description?: StringFilter<"AbilityCard"> | string
    maxPerDeck?: IntFilter<"AbilityCard"> | number
    key?: StringFilter<"AbilityCard"> | string
    attributs?: EnumAttributFilter<"AbilityCard"> | $Enums.Attribut
    createdAt?: DateTimeFilter<"AbilityCard"> | Date | string
    updatedAt?: DateTimeFilter<"AbilityCard"> | Date | string
    AbilityCardDeck?: AbilityCardDeckListRelationFilter
  }

  export type AbilityCardOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    attributs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    AbilityCardDeck?: AbilityCardDeckOrderByRelationAggregateInput
  }

  export type AbilityCardWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nom?: string
    AND?: AbilityCardWhereInput | AbilityCardWhereInput[]
    OR?: AbilityCardWhereInput[]
    NOT?: AbilityCardWhereInput | AbilityCardWhereInput[]
    description?: StringFilter<"AbilityCard"> | string
    maxPerDeck?: IntFilter<"AbilityCard"> | number
    key?: StringFilter<"AbilityCard"> | string
    attributs?: EnumAttributFilter<"AbilityCard"> | $Enums.Attribut
    createdAt?: DateTimeFilter<"AbilityCard"> | Date | string
    updatedAt?: DateTimeFilter<"AbilityCard"> | Date | string
    AbilityCardDeck?: AbilityCardDeckListRelationFilter
  }, "id" | "nom">

  export type AbilityCardOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    attributs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AbilityCardCountOrderByAggregateInput
    _avg?: AbilityCardAvgOrderByAggregateInput
    _max?: AbilityCardMaxOrderByAggregateInput
    _min?: AbilityCardMinOrderByAggregateInput
    _sum?: AbilityCardSumOrderByAggregateInput
  }

  export type AbilityCardScalarWhereWithAggregatesInput = {
    AND?: AbilityCardScalarWhereWithAggregatesInput | AbilityCardScalarWhereWithAggregatesInput[]
    OR?: AbilityCardScalarWhereWithAggregatesInput[]
    NOT?: AbilityCardScalarWhereWithAggregatesInput | AbilityCardScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AbilityCard"> | string
    nom?: StringWithAggregatesFilter<"AbilityCard"> | string
    description?: StringWithAggregatesFilter<"AbilityCard"> | string
    maxPerDeck?: IntWithAggregatesFilter<"AbilityCard"> | number
    key?: StringWithAggregatesFilter<"AbilityCard"> | string
    attributs?: EnumAttributWithAggregatesFilter<"AbilityCard"> | $Enums.Attribut
    createdAt?: DateTimeWithAggregatesFilter<"AbilityCard"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AbilityCard"> | Date | string
  }

  export type ExclusivesAbilityCardsWhereInput = {
    AND?: ExclusivesAbilityCardsWhereInput | ExclusivesAbilityCardsWhereInput[]
    OR?: ExclusivesAbilityCardsWhereInput[]
    NOT?: ExclusivesAbilityCardsWhereInput | ExclusivesAbilityCardsWhereInput[]
    id?: StringFilter<"ExclusivesAbilityCards"> | string
    nom?: StringFilter<"ExclusivesAbilityCards"> | string
    description?: StringFilter<"ExclusivesAbilityCards"> | string
    maxPerDeck?: IntFilter<"ExclusivesAbilityCards"> | number
    key?: StringFilter<"ExclusivesAbilityCards"> | string
    createdAt?: DateTimeFilter<"ExclusivesAbilityCards"> | Date | string
    updatedAt?: DateTimeFilter<"ExclusivesAbilityCards"> | Date | string
    bakugan?: BakuganListRelationFilter
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckListRelationFilter
  }

  export type ExclusivesAbilityCardsOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bakugan?: BakuganOrderByRelationAggregateInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckOrderByRelationAggregateInput
  }

  export type ExclusivesAbilityCardsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nom?: string
    AND?: ExclusivesAbilityCardsWhereInput | ExclusivesAbilityCardsWhereInput[]
    OR?: ExclusivesAbilityCardsWhereInput[]
    NOT?: ExclusivesAbilityCardsWhereInput | ExclusivesAbilityCardsWhereInput[]
    description?: StringFilter<"ExclusivesAbilityCards"> | string
    maxPerDeck?: IntFilter<"ExclusivesAbilityCards"> | number
    key?: StringFilter<"ExclusivesAbilityCards"> | string
    createdAt?: DateTimeFilter<"ExclusivesAbilityCards"> | Date | string
    updatedAt?: DateTimeFilter<"ExclusivesAbilityCards"> | Date | string
    bakugan?: BakuganListRelationFilter
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckListRelationFilter
  }, "id" | "nom">

  export type ExclusivesAbilityCardsOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ExclusivesAbilityCardsCountOrderByAggregateInput
    _avg?: ExclusivesAbilityCardsAvgOrderByAggregateInput
    _max?: ExclusivesAbilityCardsMaxOrderByAggregateInput
    _min?: ExclusivesAbilityCardsMinOrderByAggregateInput
    _sum?: ExclusivesAbilityCardsSumOrderByAggregateInput
  }

  export type ExclusivesAbilityCardsScalarWhereWithAggregatesInput = {
    AND?: ExclusivesAbilityCardsScalarWhereWithAggregatesInput | ExclusivesAbilityCardsScalarWhereWithAggregatesInput[]
    OR?: ExclusivesAbilityCardsScalarWhereWithAggregatesInput[]
    NOT?: ExclusivesAbilityCardsScalarWhereWithAggregatesInput | ExclusivesAbilityCardsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExclusivesAbilityCards"> | string
    nom?: StringWithAggregatesFilter<"ExclusivesAbilityCards"> | string
    description?: StringWithAggregatesFilter<"ExclusivesAbilityCards"> | string
    maxPerDeck?: IntWithAggregatesFilter<"ExclusivesAbilityCards"> | number
    key?: StringWithAggregatesFilter<"ExclusivesAbilityCards"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ExclusivesAbilityCards"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ExclusivesAbilityCards"> | Date | string
  }

  export type GateCardsWhereInput = {
    AND?: GateCardsWhereInput | GateCardsWhereInput[]
    OR?: GateCardsWhereInput[]
    NOT?: GateCardsWhereInput | GateCardsWhereInput[]
    id?: StringFilter<"GateCards"> | string
    nom?: StringFilter<"GateCards"> | string
    description?: StringFilter<"GateCards"> | string
    maxPerDeck?: IntFilter<"GateCards"> | number
    key?: StringFilter<"GateCards"> | string
    deckId?: StringNullableFilter<"GateCards"> | string | null
    GateCardDeck?: GateCardDeckListRelationFilter
  }

  export type GateCardsOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    deckId?: SortOrderInput | SortOrder
    GateCardDeck?: GateCardDeckOrderByRelationAggregateInput
  }

  export type GateCardsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nom?: string
    AND?: GateCardsWhereInput | GateCardsWhereInput[]
    OR?: GateCardsWhereInput[]
    NOT?: GateCardsWhereInput | GateCardsWhereInput[]
    description?: StringFilter<"GateCards"> | string
    maxPerDeck?: IntFilter<"GateCards"> | number
    key?: StringFilter<"GateCards"> | string
    deckId?: StringNullableFilter<"GateCards"> | string | null
    GateCardDeck?: GateCardDeckListRelationFilter
  }, "id" | "nom">

  export type GateCardsOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    deckId?: SortOrderInput | SortOrder
    _count?: GateCardsCountOrderByAggregateInput
    _avg?: GateCardsAvgOrderByAggregateInput
    _max?: GateCardsMaxOrderByAggregateInput
    _min?: GateCardsMinOrderByAggregateInput
    _sum?: GateCardsSumOrderByAggregateInput
  }

  export type GateCardsScalarWhereWithAggregatesInput = {
    AND?: GateCardsScalarWhereWithAggregatesInput | GateCardsScalarWhereWithAggregatesInput[]
    OR?: GateCardsScalarWhereWithAggregatesInput[]
    NOT?: GateCardsScalarWhereWithAggregatesInput | GateCardsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GateCards"> | string
    nom?: StringWithAggregatesFilter<"GateCards"> | string
    description?: StringWithAggregatesFilter<"GateCards"> | string
    maxPerDeck?: IntWithAggregatesFilter<"GateCards"> | number
    key?: StringWithAggregatesFilter<"GateCards"> | string
    deckId?: StringNullableWithAggregatesFilter<"GateCards"> | string | null
  }

  export type DeckWhereInput = {
    AND?: DeckWhereInput | DeckWhereInput[]
    OR?: DeckWhereInput[]
    NOT?: DeckWhereInput | DeckWhereInput[]
    id?: StringFilter<"Deck"> | string
    name?: StringFilter<"Deck"> | string
    userId?: StringFilter<"Deck"> | string
    createdAt?: DateTimeFilter<"Deck"> | Date | string
    updatedAt?: DateTimeFilter<"Deck"> | Date | string
    roomId?: StringNullableFilter<"Deck"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    bakugans?: BakuganListRelationFilter
    AbilityCardDeck?: AbilityCardDeckListRelationFilter
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckListRelationFilter
    GateCardDeck?: GateCardDeckListRelationFilter
    Room?: RoomListRelationFilter
  }

  export type DeckOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    roomId?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
    bakugans?: BakuganOrderByRelationAggregateInput
    AbilityCardDeck?: AbilityCardDeckOrderByRelationAggregateInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckOrderByRelationAggregateInput
    GateCardDeck?: GateCardDeckOrderByRelationAggregateInput
    Room?: RoomOrderByRelationAggregateInput
  }

  export type DeckWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DeckWhereInput | DeckWhereInput[]
    OR?: DeckWhereInput[]
    NOT?: DeckWhereInput | DeckWhereInput[]
    name?: StringFilter<"Deck"> | string
    userId?: StringFilter<"Deck"> | string
    createdAt?: DateTimeFilter<"Deck"> | Date | string
    updatedAt?: DateTimeFilter<"Deck"> | Date | string
    roomId?: StringNullableFilter<"Deck"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    bakugans?: BakuganListRelationFilter
    AbilityCardDeck?: AbilityCardDeckListRelationFilter
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckListRelationFilter
    GateCardDeck?: GateCardDeckListRelationFilter
    Room?: RoomListRelationFilter
  }, "id">

  export type DeckOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    roomId?: SortOrderInput | SortOrder
    _count?: DeckCountOrderByAggregateInput
    _max?: DeckMaxOrderByAggregateInput
    _min?: DeckMinOrderByAggregateInput
  }

  export type DeckScalarWhereWithAggregatesInput = {
    AND?: DeckScalarWhereWithAggregatesInput | DeckScalarWhereWithAggregatesInput[]
    OR?: DeckScalarWhereWithAggregatesInput[]
    NOT?: DeckScalarWhereWithAggregatesInput | DeckScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Deck"> | string
    name?: StringWithAggregatesFilter<"Deck"> | string
    userId?: StringWithAggregatesFilter<"Deck"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Deck"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Deck"> | Date | string
    roomId?: StringNullableWithAggregatesFilter<"Deck"> | string | null
  }

  export type AbilityCardDeckWhereInput = {
    AND?: AbilityCardDeckWhereInput | AbilityCardDeckWhereInput[]
    OR?: AbilityCardDeckWhereInput[]
    NOT?: AbilityCardDeckWhereInput | AbilityCardDeckWhereInput[]
    id?: StringFilter<"AbilityCardDeck"> | string
    abilityCardId?: StringFilter<"AbilityCardDeck"> | string
    deckId?: StringFilter<"AbilityCardDeck"> | string
    abilityCard?: XOR<AbilityCardScalarRelationFilter, AbilityCardWhereInput>
    deck?: XOR<DeckScalarRelationFilter, DeckWhereInput>
  }

  export type AbilityCardDeckOrderByWithRelationInput = {
    id?: SortOrder
    abilityCardId?: SortOrder
    deckId?: SortOrder
    abilityCard?: AbilityCardOrderByWithRelationInput
    deck?: DeckOrderByWithRelationInput
  }

  export type AbilityCardDeckWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AbilityCardDeckWhereInput | AbilityCardDeckWhereInput[]
    OR?: AbilityCardDeckWhereInput[]
    NOT?: AbilityCardDeckWhereInput | AbilityCardDeckWhereInput[]
    abilityCardId?: StringFilter<"AbilityCardDeck"> | string
    deckId?: StringFilter<"AbilityCardDeck"> | string
    abilityCard?: XOR<AbilityCardScalarRelationFilter, AbilityCardWhereInput>
    deck?: XOR<DeckScalarRelationFilter, DeckWhereInput>
  }, "id">

  export type AbilityCardDeckOrderByWithAggregationInput = {
    id?: SortOrder
    abilityCardId?: SortOrder
    deckId?: SortOrder
    _count?: AbilityCardDeckCountOrderByAggregateInput
    _max?: AbilityCardDeckMaxOrderByAggregateInput
    _min?: AbilityCardDeckMinOrderByAggregateInput
  }

  export type AbilityCardDeckScalarWhereWithAggregatesInput = {
    AND?: AbilityCardDeckScalarWhereWithAggregatesInput | AbilityCardDeckScalarWhereWithAggregatesInput[]
    OR?: AbilityCardDeckScalarWhereWithAggregatesInput[]
    NOT?: AbilityCardDeckScalarWhereWithAggregatesInput | AbilityCardDeckScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AbilityCardDeck"> | string
    abilityCardId?: StringWithAggregatesFilter<"AbilityCardDeck"> | string
    deckId?: StringWithAggregatesFilter<"AbilityCardDeck"> | string
  }

  export type ExclusiveAbilityCardDeckWhereInput = {
    AND?: ExclusiveAbilityCardDeckWhereInput | ExclusiveAbilityCardDeckWhereInput[]
    OR?: ExclusiveAbilityCardDeckWhereInput[]
    NOT?: ExclusiveAbilityCardDeckWhereInput | ExclusiveAbilityCardDeckWhereInput[]
    id?: StringFilter<"ExclusiveAbilityCardDeck"> | string
    exclusiveAbilityCardsId?: StringFilter<"ExclusiveAbilityCardDeck"> | string
    deckId?: StringFilter<"ExclusiveAbilityCardDeck"> | string
    exclusiveAbilityCards?: XOR<ExclusivesAbilityCardsScalarRelationFilter, ExclusivesAbilityCardsWhereInput>
    deck?: XOR<DeckScalarRelationFilter, DeckWhereInput>
  }

  export type ExclusiveAbilityCardDeckOrderByWithRelationInput = {
    id?: SortOrder
    exclusiveAbilityCardsId?: SortOrder
    deckId?: SortOrder
    exclusiveAbilityCards?: ExclusivesAbilityCardsOrderByWithRelationInput
    deck?: DeckOrderByWithRelationInput
  }

  export type ExclusiveAbilityCardDeckWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExclusiveAbilityCardDeckWhereInput | ExclusiveAbilityCardDeckWhereInput[]
    OR?: ExclusiveAbilityCardDeckWhereInput[]
    NOT?: ExclusiveAbilityCardDeckWhereInput | ExclusiveAbilityCardDeckWhereInput[]
    exclusiveAbilityCardsId?: StringFilter<"ExclusiveAbilityCardDeck"> | string
    deckId?: StringFilter<"ExclusiveAbilityCardDeck"> | string
    exclusiveAbilityCards?: XOR<ExclusivesAbilityCardsScalarRelationFilter, ExclusivesAbilityCardsWhereInput>
    deck?: XOR<DeckScalarRelationFilter, DeckWhereInput>
  }, "id">

  export type ExclusiveAbilityCardDeckOrderByWithAggregationInput = {
    id?: SortOrder
    exclusiveAbilityCardsId?: SortOrder
    deckId?: SortOrder
    _count?: ExclusiveAbilityCardDeckCountOrderByAggregateInput
    _max?: ExclusiveAbilityCardDeckMaxOrderByAggregateInput
    _min?: ExclusiveAbilityCardDeckMinOrderByAggregateInput
  }

  export type ExclusiveAbilityCardDeckScalarWhereWithAggregatesInput = {
    AND?: ExclusiveAbilityCardDeckScalarWhereWithAggregatesInput | ExclusiveAbilityCardDeckScalarWhereWithAggregatesInput[]
    OR?: ExclusiveAbilityCardDeckScalarWhereWithAggregatesInput[]
    NOT?: ExclusiveAbilityCardDeckScalarWhereWithAggregatesInput | ExclusiveAbilityCardDeckScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExclusiveAbilityCardDeck"> | string
    exclusiveAbilityCardsId?: StringWithAggregatesFilter<"ExclusiveAbilityCardDeck"> | string
    deckId?: StringWithAggregatesFilter<"ExclusiveAbilityCardDeck"> | string
  }

  export type GateCardDeckWhereInput = {
    AND?: GateCardDeckWhereInput | GateCardDeckWhereInput[]
    OR?: GateCardDeckWhereInput[]
    NOT?: GateCardDeckWhereInput | GateCardDeckWhereInput[]
    id?: StringFilter<"GateCardDeck"> | string
    gateCardsId?: StringFilter<"GateCardDeck"> | string
    deckId?: StringFilter<"GateCardDeck"> | string
    gateCards?: XOR<GateCardsScalarRelationFilter, GateCardsWhereInput>
    deck?: XOR<DeckScalarRelationFilter, DeckWhereInput>
  }

  export type GateCardDeckOrderByWithRelationInput = {
    id?: SortOrder
    gateCardsId?: SortOrder
    deckId?: SortOrder
    gateCards?: GateCardsOrderByWithRelationInput
    deck?: DeckOrderByWithRelationInput
  }

  export type GateCardDeckWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: GateCardDeckWhereInput | GateCardDeckWhereInput[]
    OR?: GateCardDeckWhereInput[]
    NOT?: GateCardDeckWhereInput | GateCardDeckWhereInput[]
    gateCardsId?: StringFilter<"GateCardDeck"> | string
    deckId?: StringFilter<"GateCardDeck"> | string
    gateCards?: XOR<GateCardsScalarRelationFilter, GateCardsWhereInput>
    deck?: XOR<DeckScalarRelationFilter, DeckWhereInput>
  }, "id">

  export type GateCardDeckOrderByWithAggregationInput = {
    id?: SortOrder
    gateCardsId?: SortOrder
    deckId?: SortOrder
    _count?: GateCardDeckCountOrderByAggregateInput
    _max?: GateCardDeckMaxOrderByAggregateInput
    _min?: GateCardDeckMinOrderByAggregateInput
  }

  export type GateCardDeckScalarWhereWithAggregatesInput = {
    AND?: GateCardDeckScalarWhereWithAggregatesInput | GateCardDeckScalarWhereWithAggregatesInput[]
    OR?: GateCardDeckScalarWhereWithAggregatesInput[]
    NOT?: GateCardDeckScalarWhereWithAggregatesInput | GateCardDeckScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GateCardDeck"> | string
    gateCardsId?: StringWithAggregatesFilter<"GateCardDeck"> | string
    deckId?: StringWithAggregatesFilter<"GateCardDeck"> | string
  }

  export type RoomWhereInput = {
    AND?: RoomWhereInput | RoomWhereInput[]
    OR?: RoomWhereInput[]
    NOT?: RoomWhereInput | RoomWhereInput[]
    id?: StringFilter<"Room"> | string
    finished?: BoolFilter<"Room"> | boolean
    winnerId?: StringNullableFilter<"Room"> | string | null
    players?: UserListRelationFilter
    decks?: DeckListRelationFilter
    winner?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type RoomOrderByWithRelationInput = {
    id?: SortOrder
    finished?: SortOrder
    winnerId?: SortOrderInput | SortOrder
    players?: UserOrderByRelationAggregateInput
    decks?: DeckOrderByRelationAggregateInput
    winner?: UserOrderByWithRelationInput
  }

  export type RoomWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RoomWhereInput | RoomWhereInput[]
    OR?: RoomWhereInput[]
    NOT?: RoomWhereInput | RoomWhereInput[]
    finished?: BoolFilter<"Room"> | boolean
    winnerId?: StringNullableFilter<"Room"> | string | null
    players?: UserListRelationFilter
    decks?: DeckListRelationFilter
    winner?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id">

  export type RoomOrderByWithAggregationInput = {
    id?: SortOrder
    finished?: SortOrder
    winnerId?: SortOrderInput | SortOrder
    _count?: RoomCountOrderByAggregateInput
    _max?: RoomMaxOrderByAggregateInput
    _min?: RoomMinOrderByAggregateInput
  }

  export type RoomScalarWhereWithAggregatesInput = {
    AND?: RoomScalarWhereWithAggregatesInput | RoomScalarWhereWithAggregatesInput[]
    OR?: RoomScalarWhereWithAggregatesInput[]
    NOT?: RoomScalarWhereWithAggregatesInput | RoomScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Room"> | string
    finished?: BoolWithAggregatesFilter<"Room"> | boolean
    winnerId?: StringNullableWithAggregatesFilter<"Room"> | string | null
  }

  export type UserCreateInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    accounts?: AccountCreateNestedManyWithoutUserInput
    Deck?: DeckCreateNestedManyWithoutUserInput
    Rooms?: RoomCreateNestedManyWithoutPlayersInput
    victories?: RoomCreateNestedManyWithoutWinnerInput
  }

  export type UserUncheckedCreateInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    Deck?: DeckUncheckedCreateNestedManyWithoutUserInput
    Rooms?: RoomUncheckedCreateNestedManyWithoutPlayersInput
    victories?: RoomUncheckedCreateNestedManyWithoutWinnerInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    accounts?: AccountUpdateManyWithoutUserNestedInput
    Deck?: DeckUpdateManyWithoutUserNestedInput
    Rooms?: RoomUpdateManyWithoutPlayersNestedInput
    victories?: RoomUpdateManyWithoutWinnerNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    Deck?: DeckUncheckedUpdateManyWithoutUserNestedInput
    Rooms?: RoomUncheckedUpdateManyWithoutPlayersNestedInput
    victories?: RoomUncheckedUpdateManyWithoutWinnerNestedInput
  }

  export type UserCreateManyInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionCreateInput = {
    id: string
    expiresAt: Date | string
    token: string
    createdAt: Date | string
    updatedAt: Date | string
    ipAddress?: string | null
    userAgent?: string | null
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id: string
    expiresAt: Date | string
    token: string
    createdAt: Date | string
    updatedAt: Date | string
    ipAddress?: string | null
    userAgent?: string | null
    userId: string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: StringFieldUpdateOperationsInput | string
  }

  export type SessionCreateManyInput = {
    id: string
    expiresAt: Date | string
    token: string
    createdAt: Date | string
    updatedAt: Date | string
    ipAddress?: string | null
    userAgent?: string | null
    userId: string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: StringFieldUpdateOperationsInput | string
  }

  export type AccountCreateInput = {
    id: string
    accountId: string
    providerId: string
    accessToken?: string | null
    refreshToken?: string | null
    idToken?: string | null
    accessTokenExpiresAt?: Date | string | null
    refreshTokenExpiresAt?: Date | string | null
    scope?: string | null
    password?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    user: UserCreateNestedOneWithoutAccountsInput
  }

  export type AccountUncheckedCreateInput = {
    id: string
    accountId: string
    providerId: string
    userId: string
    accessToken?: string | null
    refreshToken?: string | null
    idToken?: string | null
    accessTokenExpiresAt?: Date | string | null
    refreshTokenExpiresAt?: Date | string | null
    scope?: string | null
    password?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type AccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    providerId?: StringFieldUpdateOperationsInput | string
    accessToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    idToken?: NullableStringFieldUpdateOperationsInput | string | null
    accessTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refreshTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAccountsNestedInput
  }

  export type AccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    providerId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    accessToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    idToken?: NullableStringFieldUpdateOperationsInput | string | null
    accessTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refreshTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountCreateManyInput = {
    id: string
    accountId: string
    providerId: string
    userId: string
    accessToken?: string | null
    refreshToken?: string | null
    idToken?: string | null
    accessTokenExpiresAt?: Date | string | null
    refreshTokenExpiresAt?: Date | string | null
    scope?: string | null
    password?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type AccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    providerId?: StringFieldUpdateOperationsInput | string
    accessToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    idToken?: NullableStringFieldUpdateOperationsInput | string | null
    accessTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refreshTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    providerId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    accessToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    idToken?: NullableStringFieldUpdateOperationsInput | string | null
    accessTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refreshTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationCreateInput = {
    id: string
    identifier: string
    value: string
    expiresAt: Date | string
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
  }

  export type VerificationUncheckedCreateInput = {
    id: string
    identifier: string
    value: string
    expiresAt: Date | string
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
  }

  export type VerificationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type VerificationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type VerificationCreateManyInput = {
    id: string
    identifier: string
    value: string
    expiresAt: Date | string
    createdAt?: Date | string | null
    updatedAt?: Date | string | null
  }

  export type VerificationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type VerificationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    identifier?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BakuganCreateInput = {
    id?: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance?: number
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deckId?: string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsCreateNestedManyWithoutBakuganInput
    Deck?: DeckCreateNestedManyWithoutBakugansInput
  }

  export type BakuganUncheckedCreateInput = {
    id?: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance?: number
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deckId?: string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsUncheckedCreateNestedManyWithoutBakuganInput
    Deck?: DeckUncheckedCreateNestedManyWithoutBakugansInput
  }

  export type BakuganUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsUpdateManyWithoutBakuganNestedInput
    Deck?: DeckUpdateManyWithoutBakugansNestedInput
  }

  export type BakuganUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsUncheckedUpdateManyWithoutBakuganNestedInput
    Deck?: DeckUncheckedUpdateManyWithoutBakugansNestedInput
  }

  export type BakuganCreateManyInput = {
    id?: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance?: number
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deckId?: string | null
  }

  export type BakuganUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BakuganUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AbilityCardCreateInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    attributs: $Enums.Attribut
    createdAt?: Date | string
    updatedAt?: Date | string
    AbilityCardDeck?: AbilityCardDeckCreateNestedManyWithoutAbilityCardInput
  }

  export type AbilityCardUncheckedCreateInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    attributs: $Enums.Attribut
    createdAt?: Date | string
    updatedAt?: Date | string
    AbilityCardDeck?: AbilityCardDeckUncheckedCreateNestedManyWithoutAbilityCardInput
  }

  export type AbilityCardUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    attributs?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    AbilityCardDeck?: AbilityCardDeckUpdateManyWithoutAbilityCardNestedInput
  }

  export type AbilityCardUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    attributs?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    AbilityCardDeck?: AbilityCardDeckUncheckedUpdateManyWithoutAbilityCardNestedInput
  }

  export type AbilityCardCreateManyInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    attributs: $Enums.Attribut
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AbilityCardUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    attributs?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbilityCardUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    attributs?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExclusivesAbilityCardsCreateInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bakugan?: BakuganCreateNestedManyWithoutExclusivesAbilityCardsInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutExclusiveAbilityCardsInput
  }

  export type ExclusivesAbilityCardsUncheckedCreateInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bakugan?: BakuganUncheckedCreateNestedManyWithoutExclusivesAbilityCardsInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutExclusiveAbilityCardsInput
  }

  export type ExclusivesAbilityCardsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bakugan?: BakuganUpdateManyWithoutExclusivesAbilityCardsNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutExclusiveAbilityCardsNestedInput
  }

  export type ExclusivesAbilityCardsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bakugan?: BakuganUncheckedUpdateManyWithoutExclusivesAbilityCardsNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutExclusiveAbilityCardsNestedInput
  }

  export type ExclusivesAbilityCardsCreateManyInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ExclusivesAbilityCardsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExclusivesAbilityCardsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GateCardsCreateInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    deckId?: string | null
    GateCardDeck?: GateCardDeckCreateNestedManyWithoutGateCardsInput
  }

  export type GateCardsUncheckedCreateInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    deckId?: string | null
    GateCardDeck?: GateCardDeckUncheckedCreateNestedManyWithoutGateCardsInput
  }

  export type GateCardsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    GateCardDeck?: GateCardDeckUpdateManyWithoutGateCardsNestedInput
  }

  export type GateCardsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    GateCardDeck?: GateCardDeckUncheckedUpdateManyWithoutGateCardsNestedInput
  }

  export type GateCardsCreateManyInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    deckId?: string | null
  }

  export type GateCardsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type GateCardsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DeckCreateInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    user: UserCreateNestedOneWithoutDeckInput
    bakugans?: BakuganCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckCreateNestedManyWithoutDeckInput
    Room?: RoomCreateNestedManyWithoutDecksInput
  }

  export type DeckUncheckedCreateInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    bakugans?: BakuganUncheckedCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckUncheckedCreateNestedManyWithoutDeckInput
    Room?: RoomUncheckedCreateNestedManyWithoutDecksInput
  }

  export type DeckUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutDeckNestedInput
    bakugans?: BakuganUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUpdateManyWithoutDeckNestedInput
    Room?: RoomUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    bakugans?: BakuganUncheckedUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    Room?: RoomUncheckedUpdateManyWithoutDecksNestedInput
  }

  export type DeckCreateManyInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
  }

  export type DeckUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DeckUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AbilityCardDeckCreateInput = {
    id?: string
    abilityCard: AbilityCardCreateNestedOneWithoutAbilityCardDeckInput
    deck: DeckCreateNestedOneWithoutAbilityCardDeckInput
  }

  export type AbilityCardDeckUncheckedCreateInput = {
    id?: string
    abilityCardId: string
    deckId: string
  }

  export type AbilityCardDeckUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    abilityCard?: AbilityCardUpdateOneRequiredWithoutAbilityCardDeckNestedInput
    deck?: DeckUpdateOneRequiredWithoutAbilityCardDeckNestedInput
  }

  export type AbilityCardDeckUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    abilityCardId?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type AbilityCardDeckCreateManyInput = {
    id?: string
    abilityCardId: string
    deckId: string
  }

  export type AbilityCardDeckUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type AbilityCardDeckUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    abilityCardId?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type ExclusiveAbilityCardDeckCreateInput = {
    id?: string
    exclusiveAbilityCards: ExclusivesAbilityCardsCreateNestedOneWithoutExclusiveAbilityCardDeckInput
    deck: DeckCreateNestedOneWithoutExclusiveAbilityCardDeckInput
  }

  export type ExclusiveAbilityCardDeckUncheckedCreateInput = {
    id?: string
    exclusiveAbilityCardsId: string
    deckId: string
  }

  export type ExclusiveAbilityCardDeckUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    exclusiveAbilityCards?: ExclusivesAbilityCardsUpdateOneRequiredWithoutExclusiveAbilityCardDeckNestedInput
    deck?: DeckUpdateOneRequiredWithoutExclusiveAbilityCardDeckNestedInput
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    exclusiveAbilityCardsId?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type ExclusiveAbilityCardDeckCreateManyInput = {
    id?: string
    exclusiveAbilityCardsId: string
    deckId: string
  }

  export type ExclusiveAbilityCardDeckUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    exclusiveAbilityCardsId?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type GateCardDeckCreateInput = {
    id?: string
    gateCards: GateCardsCreateNestedOneWithoutGateCardDeckInput
    deck: DeckCreateNestedOneWithoutGateCardDeckInput
  }

  export type GateCardDeckUncheckedCreateInput = {
    id?: string
    gateCardsId: string
    deckId: string
  }

  export type GateCardDeckUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    gateCards?: GateCardsUpdateOneRequiredWithoutGateCardDeckNestedInput
    deck?: DeckUpdateOneRequiredWithoutGateCardDeckNestedInput
  }

  export type GateCardDeckUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    gateCardsId?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type GateCardDeckCreateManyInput = {
    id?: string
    gateCardsId: string
    deckId: string
  }

  export type GateCardDeckUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type GateCardDeckUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    gateCardsId?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type RoomCreateInput = {
    id?: string
    finished?: boolean
    players?: UserCreateNestedManyWithoutRoomsInput
    decks?: DeckCreateNestedManyWithoutRoomInput
    winner?: UserCreateNestedOneWithoutVictoriesInput
  }

  export type RoomUncheckedCreateInput = {
    id?: string
    finished?: boolean
    winnerId?: string | null
    players?: UserUncheckedCreateNestedManyWithoutRoomsInput
    decks?: DeckUncheckedCreateNestedManyWithoutRoomInput
  }

  export type RoomUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    players?: UserUpdateManyWithoutRoomsNestedInput
    decks?: DeckUpdateManyWithoutRoomNestedInput
    winner?: UserUpdateOneWithoutVictoriesNestedInput
  }

  export type RoomUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    winnerId?: NullableStringFieldUpdateOperationsInput | string | null
    players?: UserUncheckedUpdateManyWithoutRoomsNestedInput
    decks?: DeckUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type RoomCreateManyInput = {
    id?: string
    finished?: boolean
    winnerId?: string | null
  }

  export type RoomUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
  }

  export type RoomUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    winnerId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type EnumRolesFilter<$PrismaModel = never> = {
    equals?: $Enums.Roles | EnumRolesFieldRefInput<$PrismaModel>
    in?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    notIn?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    not?: NestedEnumRolesFilter<$PrismaModel> | $Enums.Roles
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type AccountListRelationFilter = {
    every?: AccountWhereInput
    some?: AccountWhereInput
    none?: AccountWhereInput
  }

  export type DeckListRelationFilter = {
    every?: DeckWhereInput
    some?: DeckWhereInput
    none?: DeckWhereInput
  }

  export type RoomListRelationFilter = {
    every?: RoomWhereInput
    some?: RoomWhereInput
    none?: RoomWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DeckOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoomOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    role?: SortOrder
    username?: SortOrder
    displayUsername?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    role?: SortOrder
    username?: SortOrder
    displayUsername?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    role?: SortOrder
    username?: SortOrder
    displayUsername?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumRolesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Roles | EnumRolesFieldRefInput<$PrismaModel>
    in?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    notIn?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    not?: NestedEnumRolesWithAggregatesFilter<$PrismaModel> | $Enums.Roles
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRolesFilter<$PrismaModel>
    _max?: NestedEnumRolesFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    expiresAt?: SortOrder
    token?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    userId?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    expiresAt?: SortOrder
    token?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    userId?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    expiresAt?: SortOrder
    token?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    userId?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type AccountCountOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    providerId?: SortOrder
    userId?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    idToken?: SortOrder
    accessTokenExpiresAt?: SortOrder
    refreshTokenExpiresAt?: SortOrder
    scope?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AccountMaxOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    providerId?: SortOrder
    userId?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    idToken?: SortOrder
    accessTokenExpiresAt?: SortOrder
    refreshTokenExpiresAt?: SortOrder
    scope?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AccountMinOrderByAggregateInput = {
    id?: SortOrder
    accountId?: SortOrder
    providerId?: SortOrder
    userId?: SortOrder
    accessToken?: SortOrder
    refreshToken?: SortOrder
    idToken?: SortOrder
    accessTokenExpiresAt?: SortOrder
    refreshTokenExpiresAt?: SortOrder
    scope?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type VerificationCountOrderByAggregateInput = {
    id?: SortOrder
    identifier?: SortOrder
    value?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VerificationMaxOrderByAggregateInput = {
    id?: SortOrder
    identifier?: SortOrder
    value?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VerificationMinOrderByAggregateInput = {
    id?: SortOrder
    identifier?: SortOrder
    value?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumAttributFilter<$PrismaModel = never> = {
    equals?: $Enums.Attribut | EnumAttributFieldRefInput<$PrismaModel>
    in?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    notIn?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    not?: NestedEnumAttributFilter<$PrismaModel> | $Enums.Attribut
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type ExclusivesAbilityCardsListRelationFilter = {
    every?: ExclusivesAbilityCardsWhereInput
    some?: ExclusivesAbilityCardsWhereInput
    none?: ExclusivesAbilityCardsWhereInput
  }

  export type ExclusivesAbilityCardsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BakuganNomAttributCompoundUniqueInput = {
    nom: string
    attribut: $Enums.Attribut
  }

  export type BakuganCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    attribut?: SortOrder
    niveauDePuissance?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deckId?: SortOrder
  }

  export type BakuganAvgOrderByAggregateInput = {
    niveauDePuissance?: SortOrder
  }

  export type BakuganMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    attribut?: SortOrder
    niveauDePuissance?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deckId?: SortOrder
  }

  export type BakuganMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    attribut?: SortOrder
    niveauDePuissance?: SortOrder
    image?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deckId?: SortOrder
  }

  export type BakuganSumOrderByAggregateInput = {
    niveauDePuissance?: SortOrder
  }

  export type EnumAttributWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Attribut | EnumAttributFieldRefInput<$PrismaModel>
    in?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    notIn?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    not?: NestedEnumAttributWithAggregatesFilter<$PrismaModel> | $Enums.Attribut
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAttributFilter<$PrismaModel>
    _max?: NestedEnumAttributFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type AbilityCardDeckListRelationFilter = {
    every?: AbilityCardDeckWhereInput
    some?: AbilityCardDeckWhereInput
    none?: AbilityCardDeckWhereInput
  }

  export type AbilityCardDeckOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AbilityCardCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    attributs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AbilityCardAvgOrderByAggregateInput = {
    maxPerDeck?: SortOrder
  }

  export type AbilityCardMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    attributs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AbilityCardMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    attributs?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AbilityCardSumOrderByAggregateInput = {
    maxPerDeck?: SortOrder
  }

  export type BakuganListRelationFilter = {
    every?: BakuganWhereInput
    some?: BakuganWhereInput
    none?: BakuganWhereInput
  }

  export type ExclusiveAbilityCardDeckListRelationFilter = {
    every?: ExclusiveAbilityCardDeckWhereInput
    some?: ExclusiveAbilityCardDeckWhereInput
    none?: ExclusiveAbilityCardDeckWhereInput
  }

  export type BakuganOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExclusiveAbilityCardDeckOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExclusivesAbilityCardsCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExclusivesAbilityCardsAvgOrderByAggregateInput = {
    maxPerDeck?: SortOrder
  }

  export type ExclusivesAbilityCardsMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExclusivesAbilityCardsMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExclusivesAbilityCardsSumOrderByAggregateInput = {
    maxPerDeck?: SortOrder
  }

  export type GateCardDeckListRelationFilter = {
    every?: GateCardDeckWhereInput
    some?: GateCardDeckWhereInput
    none?: GateCardDeckWhereInput
  }

  export type GateCardDeckOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GateCardsCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    deckId?: SortOrder
  }

  export type GateCardsAvgOrderByAggregateInput = {
    maxPerDeck?: SortOrder
  }

  export type GateCardsMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    deckId?: SortOrder
  }

  export type GateCardsMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    description?: SortOrder
    maxPerDeck?: SortOrder
    key?: SortOrder
    deckId?: SortOrder
  }

  export type GateCardsSumOrderByAggregateInput = {
    maxPerDeck?: SortOrder
  }

  export type DeckCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    roomId?: SortOrder
  }

  export type DeckMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    roomId?: SortOrder
  }

  export type DeckMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    roomId?: SortOrder
  }

  export type AbilityCardScalarRelationFilter = {
    is?: AbilityCardWhereInput
    isNot?: AbilityCardWhereInput
  }

  export type DeckScalarRelationFilter = {
    is?: DeckWhereInput
    isNot?: DeckWhereInput
  }

  export type AbilityCardDeckCountOrderByAggregateInput = {
    id?: SortOrder
    abilityCardId?: SortOrder
    deckId?: SortOrder
  }

  export type AbilityCardDeckMaxOrderByAggregateInput = {
    id?: SortOrder
    abilityCardId?: SortOrder
    deckId?: SortOrder
  }

  export type AbilityCardDeckMinOrderByAggregateInput = {
    id?: SortOrder
    abilityCardId?: SortOrder
    deckId?: SortOrder
  }

  export type ExclusivesAbilityCardsScalarRelationFilter = {
    is?: ExclusivesAbilityCardsWhereInput
    isNot?: ExclusivesAbilityCardsWhereInput
  }

  export type ExclusiveAbilityCardDeckCountOrderByAggregateInput = {
    id?: SortOrder
    exclusiveAbilityCardsId?: SortOrder
    deckId?: SortOrder
  }

  export type ExclusiveAbilityCardDeckMaxOrderByAggregateInput = {
    id?: SortOrder
    exclusiveAbilityCardsId?: SortOrder
    deckId?: SortOrder
  }

  export type ExclusiveAbilityCardDeckMinOrderByAggregateInput = {
    id?: SortOrder
    exclusiveAbilityCardsId?: SortOrder
    deckId?: SortOrder
  }

  export type GateCardsScalarRelationFilter = {
    is?: GateCardsWhereInput
    isNot?: GateCardsWhereInput
  }

  export type GateCardDeckCountOrderByAggregateInput = {
    id?: SortOrder
    gateCardsId?: SortOrder
    deckId?: SortOrder
  }

  export type GateCardDeckMaxOrderByAggregateInput = {
    id?: SortOrder
    gateCardsId?: SortOrder
    deckId?: SortOrder
  }

  export type GateCardDeckMinOrderByAggregateInput = {
    id?: SortOrder
    gateCardsId?: SortOrder
    deckId?: SortOrder
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoomCountOrderByAggregateInput = {
    id?: SortOrder
    finished?: SortOrder
    winnerId?: SortOrder
  }

  export type RoomMaxOrderByAggregateInput = {
    id?: SortOrder
    finished?: SortOrder
    winnerId?: SortOrder
  }

  export type RoomMinOrderByAggregateInput = {
    id?: SortOrder
    finished?: SortOrder
    winnerId?: SortOrder
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type AccountCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type DeckCreateNestedManyWithoutUserInput = {
    create?: XOR<DeckCreateWithoutUserInput, DeckUncheckedCreateWithoutUserInput> | DeckCreateWithoutUserInput[] | DeckUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutUserInput | DeckCreateOrConnectWithoutUserInput[]
    createMany?: DeckCreateManyUserInputEnvelope
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
  }

  export type RoomCreateNestedManyWithoutPlayersInput = {
    create?: XOR<RoomCreateWithoutPlayersInput, RoomUncheckedCreateWithoutPlayersInput> | RoomCreateWithoutPlayersInput[] | RoomUncheckedCreateWithoutPlayersInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutPlayersInput | RoomCreateOrConnectWithoutPlayersInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
  }

  export type RoomCreateNestedManyWithoutWinnerInput = {
    create?: XOR<RoomCreateWithoutWinnerInput, RoomUncheckedCreateWithoutWinnerInput> | RoomCreateWithoutWinnerInput[] | RoomUncheckedCreateWithoutWinnerInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutWinnerInput | RoomCreateOrConnectWithoutWinnerInput[]
    createMany?: RoomCreateManyWinnerInputEnvelope
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type AccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type DeckUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<DeckCreateWithoutUserInput, DeckUncheckedCreateWithoutUserInput> | DeckCreateWithoutUserInput[] | DeckUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutUserInput | DeckCreateOrConnectWithoutUserInput[]
    createMany?: DeckCreateManyUserInputEnvelope
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
  }

  export type RoomUncheckedCreateNestedManyWithoutPlayersInput = {
    create?: XOR<RoomCreateWithoutPlayersInput, RoomUncheckedCreateWithoutPlayersInput> | RoomCreateWithoutPlayersInput[] | RoomUncheckedCreateWithoutPlayersInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutPlayersInput | RoomCreateOrConnectWithoutPlayersInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
  }

  export type RoomUncheckedCreateNestedManyWithoutWinnerInput = {
    create?: XOR<RoomCreateWithoutWinnerInput, RoomUncheckedCreateWithoutWinnerInput> | RoomCreateWithoutWinnerInput[] | RoomUncheckedCreateWithoutWinnerInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutWinnerInput | RoomCreateOrConnectWithoutWinnerInput[]
    createMany?: RoomCreateManyWinnerInputEnvelope
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EnumRolesFieldUpdateOperationsInput = {
    set?: $Enums.Roles
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type AccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type DeckUpdateManyWithoutUserNestedInput = {
    create?: XOR<DeckCreateWithoutUserInput, DeckUncheckedCreateWithoutUserInput> | DeckCreateWithoutUserInput[] | DeckUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutUserInput | DeckCreateOrConnectWithoutUserInput[]
    upsert?: DeckUpsertWithWhereUniqueWithoutUserInput | DeckUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: DeckCreateManyUserInputEnvelope
    set?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    disconnect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    delete?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    update?: DeckUpdateWithWhereUniqueWithoutUserInput | DeckUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: DeckUpdateManyWithWhereWithoutUserInput | DeckUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: DeckScalarWhereInput | DeckScalarWhereInput[]
  }

  export type RoomUpdateManyWithoutPlayersNestedInput = {
    create?: XOR<RoomCreateWithoutPlayersInput, RoomUncheckedCreateWithoutPlayersInput> | RoomCreateWithoutPlayersInput[] | RoomUncheckedCreateWithoutPlayersInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutPlayersInput | RoomCreateOrConnectWithoutPlayersInput[]
    upsert?: RoomUpsertWithWhereUniqueWithoutPlayersInput | RoomUpsertWithWhereUniqueWithoutPlayersInput[]
    set?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    disconnect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    delete?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    update?: RoomUpdateWithWhereUniqueWithoutPlayersInput | RoomUpdateWithWhereUniqueWithoutPlayersInput[]
    updateMany?: RoomUpdateManyWithWhereWithoutPlayersInput | RoomUpdateManyWithWhereWithoutPlayersInput[]
    deleteMany?: RoomScalarWhereInput | RoomScalarWhereInput[]
  }

  export type RoomUpdateManyWithoutWinnerNestedInput = {
    create?: XOR<RoomCreateWithoutWinnerInput, RoomUncheckedCreateWithoutWinnerInput> | RoomCreateWithoutWinnerInput[] | RoomUncheckedCreateWithoutWinnerInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutWinnerInput | RoomCreateOrConnectWithoutWinnerInput[]
    upsert?: RoomUpsertWithWhereUniqueWithoutWinnerInput | RoomUpsertWithWhereUniqueWithoutWinnerInput[]
    createMany?: RoomCreateManyWinnerInputEnvelope
    set?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    disconnect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    delete?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    update?: RoomUpdateWithWhereUniqueWithoutWinnerInput | RoomUpdateWithWhereUniqueWithoutWinnerInput[]
    updateMany?: RoomUpdateManyWithWhereWithoutWinnerInput | RoomUpdateManyWithWhereWithoutWinnerInput[]
    deleteMany?: RoomScalarWhereInput | RoomScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type AccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type DeckUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<DeckCreateWithoutUserInput, DeckUncheckedCreateWithoutUserInput> | DeckCreateWithoutUserInput[] | DeckUncheckedCreateWithoutUserInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutUserInput | DeckCreateOrConnectWithoutUserInput[]
    upsert?: DeckUpsertWithWhereUniqueWithoutUserInput | DeckUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: DeckCreateManyUserInputEnvelope
    set?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    disconnect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    delete?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    update?: DeckUpdateWithWhereUniqueWithoutUserInput | DeckUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: DeckUpdateManyWithWhereWithoutUserInput | DeckUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: DeckScalarWhereInput | DeckScalarWhereInput[]
  }

  export type RoomUncheckedUpdateManyWithoutPlayersNestedInput = {
    create?: XOR<RoomCreateWithoutPlayersInput, RoomUncheckedCreateWithoutPlayersInput> | RoomCreateWithoutPlayersInput[] | RoomUncheckedCreateWithoutPlayersInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutPlayersInput | RoomCreateOrConnectWithoutPlayersInput[]
    upsert?: RoomUpsertWithWhereUniqueWithoutPlayersInput | RoomUpsertWithWhereUniqueWithoutPlayersInput[]
    set?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    disconnect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    delete?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    update?: RoomUpdateWithWhereUniqueWithoutPlayersInput | RoomUpdateWithWhereUniqueWithoutPlayersInput[]
    updateMany?: RoomUpdateManyWithWhereWithoutPlayersInput | RoomUpdateManyWithWhereWithoutPlayersInput[]
    deleteMany?: RoomScalarWhereInput | RoomScalarWhereInput[]
  }

  export type RoomUncheckedUpdateManyWithoutWinnerNestedInput = {
    create?: XOR<RoomCreateWithoutWinnerInput, RoomUncheckedCreateWithoutWinnerInput> | RoomCreateWithoutWinnerInput[] | RoomUncheckedCreateWithoutWinnerInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutWinnerInput | RoomCreateOrConnectWithoutWinnerInput[]
    upsert?: RoomUpsertWithWhereUniqueWithoutWinnerInput | RoomUpsertWithWhereUniqueWithoutWinnerInput[]
    createMany?: RoomCreateManyWinnerInputEnvelope
    set?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    disconnect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    delete?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    update?: RoomUpdateWithWhereUniqueWithoutWinnerInput | RoomUpdateWithWhereUniqueWithoutWinnerInput[]
    updateMany?: RoomUpdateManyWithWhereWithoutWinnerInput | RoomUpdateManyWithWhereWithoutWinnerInput[]
    deleteMany?: RoomScalarWhereInput | RoomScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserCreateNestedOneWithoutAccountsInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutAccountsNestedInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    upsert?: UserUpsertWithoutAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAccountsInput, UserUpdateWithoutAccountsInput>, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type ExclusivesAbilityCardsCreateNestedManyWithoutBakuganInput = {
    create?: XOR<ExclusivesAbilityCardsCreateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput> | ExclusivesAbilityCardsCreateWithoutBakuganInput[] | ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput[]
    connectOrCreate?: ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput | ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput[]
    connect?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
  }

  export type DeckCreateNestedManyWithoutBakugansInput = {
    create?: XOR<DeckCreateWithoutBakugansInput, DeckUncheckedCreateWithoutBakugansInput> | DeckCreateWithoutBakugansInput[] | DeckUncheckedCreateWithoutBakugansInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutBakugansInput | DeckCreateOrConnectWithoutBakugansInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
  }

  export type ExclusivesAbilityCardsUncheckedCreateNestedManyWithoutBakuganInput = {
    create?: XOR<ExclusivesAbilityCardsCreateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput> | ExclusivesAbilityCardsCreateWithoutBakuganInput[] | ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput[]
    connectOrCreate?: ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput | ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput[]
    connect?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
  }

  export type DeckUncheckedCreateNestedManyWithoutBakugansInput = {
    create?: XOR<DeckCreateWithoutBakugansInput, DeckUncheckedCreateWithoutBakugansInput> | DeckCreateWithoutBakugansInput[] | DeckUncheckedCreateWithoutBakugansInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutBakugansInput | DeckCreateOrConnectWithoutBakugansInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
  }

  export type EnumAttributFieldUpdateOperationsInput = {
    set?: $Enums.Attribut
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ExclusivesAbilityCardsUpdateManyWithoutBakuganNestedInput = {
    create?: XOR<ExclusivesAbilityCardsCreateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput> | ExclusivesAbilityCardsCreateWithoutBakuganInput[] | ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput[]
    connectOrCreate?: ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput | ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput[]
    upsert?: ExclusivesAbilityCardsUpsertWithWhereUniqueWithoutBakuganInput | ExclusivesAbilityCardsUpsertWithWhereUniqueWithoutBakuganInput[]
    set?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    disconnect?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    delete?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    connect?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    update?: ExclusivesAbilityCardsUpdateWithWhereUniqueWithoutBakuganInput | ExclusivesAbilityCardsUpdateWithWhereUniqueWithoutBakuganInput[]
    updateMany?: ExclusivesAbilityCardsUpdateManyWithWhereWithoutBakuganInput | ExclusivesAbilityCardsUpdateManyWithWhereWithoutBakuganInput[]
    deleteMany?: ExclusivesAbilityCardsScalarWhereInput | ExclusivesAbilityCardsScalarWhereInput[]
  }

  export type DeckUpdateManyWithoutBakugansNestedInput = {
    create?: XOR<DeckCreateWithoutBakugansInput, DeckUncheckedCreateWithoutBakugansInput> | DeckCreateWithoutBakugansInput[] | DeckUncheckedCreateWithoutBakugansInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutBakugansInput | DeckCreateOrConnectWithoutBakugansInput[]
    upsert?: DeckUpsertWithWhereUniqueWithoutBakugansInput | DeckUpsertWithWhereUniqueWithoutBakugansInput[]
    set?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    disconnect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    delete?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    update?: DeckUpdateWithWhereUniqueWithoutBakugansInput | DeckUpdateWithWhereUniqueWithoutBakugansInput[]
    updateMany?: DeckUpdateManyWithWhereWithoutBakugansInput | DeckUpdateManyWithWhereWithoutBakugansInput[]
    deleteMany?: DeckScalarWhereInput | DeckScalarWhereInput[]
  }

  export type ExclusivesAbilityCardsUncheckedUpdateManyWithoutBakuganNestedInput = {
    create?: XOR<ExclusivesAbilityCardsCreateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput> | ExclusivesAbilityCardsCreateWithoutBakuganInput[] | ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput[]
    connectOrCreate?: ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput | ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput[]
    upsert?: ExclusivesAbilityCardsUpsertWithWhereUniqueWithoutBakuganInput | ExclusivesAbilityCardsUpsertWithWhereUniqueWithoutBakuganInput[]
    set?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    disconnect?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    delete?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    connect?: ExclusivesAbilityCardsWhereUniqueInput | ExclusivesAbilityCardsWhereUniqueInput[]
    update?: ExclusivesAbilityCardsUpdateWithWhereUniqueWithoutBakuganInput | ExclusivesAbilityCardsUpdateWithWhereUniqueWithoutBakuganInput[]
    updateMany?: ExclusivesAbilityCardsUpdateManyWithWhereWithoutBakuganInput | ExclusivesAbilityCardsUpdateManyWithWhereWithoutBakuganInput[]
    deleteMany?: ExclusivesAbilityCardsScalarWhereInput | ExclusivesAbilityCardsScalarWhereInput[]
  }

  export type DeckUncheckedUpdateManyWithoutBakugansNestedInput = {
    create?: XOR<DeckCreateWithoutBakugansInput, DeckUncheckedCreateWithoutBakugansInput> | DeckCreateWithoutBakugansInput[] | DeckUncheckedCreateWithoutBakugansInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutBakugansInput | DeckCreateOrConnectWithoutBakugansInput[]
    upsert?: DeckUpsertWithWhereUniqueWithoutBakugansInput | DeckUpsertWithWhereUniqueWithoutBakugansInput[]
    set?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    disconnect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    delete?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    update?: DeckUpdateWithWhereUniqueWithoutBakugansInput | DeckUpdateWithWhereUniqueWithoutBakugansInput[]
    updateMany?: DeckUpdateManyWithWhereWithoutBakugansInput | DeckUpdateManyWithWhereWithoutBakugansInput[]
    deleteMany?: DeckScalarWhereInput | DeckScalarWhereInput[]
  }

  export type AbilityCardDeckCreateNestedManyWithoutAbilityCardInput = {
    create?: XOR<AbilityCardDeckCreateWithoutAbilityCardInput, AbilityCardDeckUncheckedCreateWithoutAbilityCardInput> | AbilityCardDeckCreateWithoutAbilityCardInput[] | AbilityCardDeckUncheckedCreateWithoutAbilityCardInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutAbilityCardInput | AbilityCardDeckCreateOrConnectWithoutAbilityCardInput[]
    createMany?: AbilityCardDeckCreateManyAbilityCardInputEnvelope
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
  }

  export type AbilityCardDeckUncheckedCreateNestedManyWithoutAbilityCardInput = {
    create?: XOR<AbilityCardDeckCreateWithoutAbilityCardInput, AbilityCardDeckUncheckedCreateWithoutAbilityCardInput> | AbilityCardDeckCreateWithoutAbilityCardInput[] | AbilityCardDeckUncheckedCreateWithoutAbilityCardInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutAbilityCardInput | AbilityCardDeckCreateOrConnectWithoutAbilityCardInput[]
    createMany?: AbilityCardDeckCreateManyAbilityCardInputEnvelope
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
  }

  export type AbilityCardDeckUpdateManyWithoutAbilityCardNestedInput = {
    create?: XOR<AbilityCardDeckCreateWithoutAbilityCardInput, AbilityCardDeckUncheckedCreateWithoutAbilityCardInput> | AbilityCardDeckCreateWithoutAbilityCardInput[] | AbilityCardDeckUncheckedCreateWithoutAbilityCardInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutAbilityCardInput | AbilityCardDeckCreateOrConnectWithoutAbilityCardInput[]
    upsert?: AbilityCardDeckUpsertWithWhereUniqueWithoutAbilityCardInput | AbilityCardDeckUpsertWithWhereUniqueWithoutAbilityCardInput[]
    createMany?: AbilityCardDeckCreateManyAbilityCardInputEnvelope
    set?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    disconnect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    delete?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    update?: AbilityCardDeckUpdateWithWhereUniqueWithoutAbilityCardInput | AbilityCardDeckUpdateWithWhereUniqueWithoutAbilityCardInput[]
    updateMany?: AbilityCardDeckUpdateManyWithWhereWithoutAbilityCardInput | AbilityCardDeckUpdateManyWithWhereWithoutAbilityCardInput[]
    deleteMany?: AbilityCardDeckScalarWhereInput | AbilityCardDeckScalarWhereInput[]
  }

  export type AbilityCardDeckUncheckedUpdateManyWithoutAbilityCardNestedInput = {
    create?: XOR<AbilityCardDeckCreateWithoutAbilityCardInput, AbilityCardDeckUncheckedCreateWithoutAbilityCardInput> | AbilityCardDeckCreateWithoutAbilityCardInput[] | AbilityCardDeckUncheckedCreateWithoutAbilityCardInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutAbilityCardInput | AbilityCardDeckCreateOrConnectWithoutAbilityCardInput[]
    upsert?: AbilityCardDeckUpsertWithWhereUniqueWithoutAbilityCardInput | AbilityCardDeckUpsertWithWhereUniqueWithoutAbilityCardInput[]
    createMany?: AbilityCardDeckCreateManyAbilityCardInputEnvelope
    set?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    disconnect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    delete?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    update?: AbilityCardDeckUpdateWithWhereUniqueWithoutAbilityCardInput | AbilityCardDeckUpdateWithWhereUniqueWithoutAbilityCardInput[]
    updateMany?: AbilityCardDeckUpdateManyWithWhereWithoutAbilityCardInput | AbilityCardDeckUpdateManyWithWhereWithoutAbilityCardInput[]
    deleteMany?: AbilityCardDeckScalarWhereInput | AbilityCardDeckScalarWhereInput[]
  }

  export type BakuganCreateNestedManyWithoutExclusivesAbilityCardsInput = {
    create?: XOR<BakuganCreateWithoutExclusivesAbilityCardsInput, BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput> | BakuganCreateWithoutExclusivesAbilityCardsInput[] | BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput | BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
  }

  export type ExclusiveAbilityCardDeckCreateNestedManyWithoutExclusiveAbilityCardsInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput> | ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInputEnvelope
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
  }

  export type BakuganUncheckedCreateNestedManyWithoutExclusivesAbilityCardsInput = {
    create?: XOR<BakuganCreateWithoutExclusivesAbilityCardsInput, BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput> | BakuganCreateWithoutExclusivesAbilityCardsInput[] | BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput | BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
  }

  export type ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutExclusiveAbilityCardsInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput> | ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInputEnvelope
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
  }

  export type BakuganUpdateManyWithoutExclusivesAbilityCardsNestedInput = {
    create?: XOR<BakuganCreateWithoutExclusivesAbilityCardsInput, BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput> | BakuganCreateWithoutExclusivesAbilityCardsInput[] | BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput | BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput[]
    upsert?: BakuganUpsertWithWhereUniqueWithoutExclusivesAbilityCardsInput | BakuganUpsertWithWhereUniqueWithoutExclusivesAbilityCardsInput[]
    set?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    disconnect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    delete?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    update?: BakuganUpdateWithWhereUniqueWithoutExclusivesAbilityCardsInput | BakuganUpdateWithWhereUniqueWithoutExclusivesAbilityCardsInput[]
    updateMany?: BakuganUpdateManyWithWhereWithoutExclusivesAbilityCardsInput | BakuganUpdateManyWithWhereWithoutExclusivesAbilityCardsInput[]
    deleteMany?: BakuganScalarWhereInput | BakuganScalarWhereInput[]
  }

  export type ExclusiveAbilityCardDeckUpdateManyWithoutExclusiveAbilityCardsNestedInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput> | ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput[]
    upsert?: ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutExclusiveAbilityCardsInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInputEnvelope
    set?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    disconnect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    delete?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    update?: ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutExclusiveAbilityCardsInput[]
    updateMany?: ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutExclusiveAbilityCardsInput[]
    deleteMany?: ExclusiveAbilityCardDeckScalarWhereInput | ExclusiveAbilityCardDeckScalarWhereInput[]
  }

  export type BakuganUncheckedUpdateManyWithoutExclusivesAbilityCardsNestedInput = {
    create?: XOR<BakuganCreateWithoutExclusivesAbilityCardsInput, BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput> | BakuganCreateWithoutExclusivesAbilityCardsInput[] | BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput | BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput[]
    upsert?: BakuganUpsertWithWhereUniqueWithoutExclusivesAbilityCardsInput | BakuganUpsertWithWhereUniqueWithoutExclusivesAbilityCardsInput[]
    set?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    disconnect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    delete?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    update?: BakuganUpdateWithWhereUniqueWithoutExclusivesAbilityCardsInput | BakuganUpdateWithWhereUniqueWithoutExclusivesAbilityCardsInput[]
    updateMany?: BakuganUpdateManyWithWhereWithoutExclusivesAbilityCardsInput | BakuganUpdateManyWithWhereWithoutExclusivesAbilityCardsInput[]
    deleteMany?: BakuganScalarWhereInput | BakuganScalarWhereInput[]
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutExclusiveAbilityCardsNestedInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput> | ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput[]
    upsert?: ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutExclusiveAbilityCardsInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInputEnvelope
    set?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    disconnect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    delete?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    update?: ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutExclusiveAbilityCardsInput[]
    updateMany?: ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutExclusiveAbilityCardsInput[]
    deleteMany?: ExclusiveAbilityCardDeckScalarWhereInput | ExclusiveAbilityCardDeckScalarWhereInput[]
  }

  export type GateCardDeckCreateNestedManyWithoutGateCardsInput = {
    create?: XOR<GateCardDeckCreateWithoutGateCardsInput, GateCardDeckUncheckedCreateWithoutGateCardsInput> | GateCardDeckCreateWithoutGateCardsInput[] | GateCardDeckUncheckedCreateWithoutGateCardsInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutGateCardsInput | GateCardDeckCreateOrConnectWithoutGateCardsInput[]
    createMany?: GateCardDeckCreateManyGateCardsInputEnvelope
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
  }

  export type GateCardDeckUncheckedCreateNestedManyWithoutGateCardsInput = {
    create?: XOR<GateCardDeckCreateWithoutGateCardsInput, GateCardDeckUncheckedCreateWithoutGateCardsInput> | GateCardDeckCreateWithoutGateCardsInput[] | GateCardDeckUncheckedCreateWithoutGateCardsInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutGateCardsInput | GateCardDeckCreateOrConnectWithoutGateCardsInput[]
    createMany?: GateCardDeckCreateManyGateCardsInputEnvelope
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
  }

  export type GateCardDeckUpdateManyWithoutGateCardsNestedInput = {
    create?: XOR<GateCardDeckCreateWithoutGateCardsInput, GateCardDeckUncheckedCreateWithoutGateCardsInput> | GateCardDeckCreateWithoutGateCardsInput[] | GateCardDeckUncheckedCreateWithoutGateCardsInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutGateCardsInput | GateCardDeckCreateOrConnectWithoutGateCardsInput[]
    upsert?: GateCardDeckUpsertWithWhereUniqueWithoutGateCardsInput | GateCardDeckUpsertWithWhereUniqueWithoutGateCardsInput[]
    createMany?: GateCardDeckCreateManyGateCardsInputEnvelope
    set?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    disconnect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    delete?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    update?: GateCardDeckUpdateWithWhereUniqueWithoutGateCardsInput | GateCardDeckUpdateWithWhereUniqueWithoutGateCardsInput[]
    updateMany?: GateCardDeckUpdateManyWithWhereWithoutGateCardsInput | GateCardDeckUpdateManyWithWhereWithoutGateCardsInput[]
    deleteMany?: GateCardDeckScalarWhereInput | GateCardDeckScalarWhereInput[]
  }

  export type GateCardDeckUncheckedUpdateManyWithoutGateCardsNestedInput = {
    create?: XOR<GateCardDeckCreateWithoutGateCardsInput, GateCardDeckUncheckedCreateWithoutGateCardsInput> | GateCardDeckCreateWithoutGateCardsInput[] | GateCardDeckUncheckedCreateWithoutGateCardsInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutGateCardsInput | GateCardDeckCreateOrConnectWithoutGateCardsInput[]
    upsert?: GateCardDeckUpsertWithWhereUniqueWithoutGateCardsInput | GateCardDeckUpsertWithWhereUniqueWithoutGateCardsInput[]
    createMany?: GateCardDeckCreateManyGateCardsInputEnvelope
    set?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    disconnect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    delete?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    update?: GateCardDeckUpdateWithWhereUniqueWithoutGateCardsInput | GateCardDeckUpdateWithWhereUniqueWithoutGateCardsInput[]
    updateMany?: GateCardDeckUpdateManyWithWhereWithoutGateCardsInput | GateCardDeckUpdateManyWithWhereWithoutGateCardsInput[]
    deleteMany?: GateCardDeckScalarWhereInput | GateCardDeckScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutDeckInput = {
    create?: XOR<UserCreateWithoutDeckInput, UserUncheckedCreateWithoutDeckInput>
    connectOrCreate?: UserCreateOrConnectWithoutDeckInput
    connect?: UserWhereUniqueInput
  }

  export type BakuganCreateNestedManyWithoutDeckInput = {
    create?: XOR<BakuganCreateWithoutDeckInput, BakuganUncheckedCreateWithoutDeckInput> | BakuganCreateWithoutDeckInput[] | BakuganUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutDeckInput | BakuganCreateOrConnectWithoutDeckInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
  }

  export type AbilityCardDeckCreateNestedManyWithoutDeckInput = {
    create?: XOR<AbilityCardDeckCreateWithoutDeckInput, AbilityCardDeckUncheckedCreateWithoutDeckInput> | AbilityCardDeckCreateWithoutDeckInput[] | AbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutDeckInput | AbilityCardDeckCreateOrConnectWithoutDeckInput[]
    createMany?: AbilityCardDeckCreateManyDeckInputEnvelope
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
  }

  export type ExclusiveAbilityCardDeckCreateNestedManyWithoutDeckInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput> | ExclusiveAbilityCardDeckCreateWithoutDeckInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyDeckInputEnvelope
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
  }

  export type GateCardDeckCreateNestedManyWithoutDeckInput = {
    create?: XOR<GateCardDeckCreateWithoutDeckInput, GateCardDeckUncheckedCreateWithoutDeckInput> | GateCardDeckCreateWithoutDeckInput[] | GateCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutDeckInput | GateCardDeckCreateOrConnectWithoutDeckInput[]
    createMany?: GateCardDeckCreateManyDeckInputEnvelope
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
  }

  export type RoomCreateNestedManyWithoutDecksInput = {
    create?: XOR<RoomCreateWithoutDecksInput, RoomUncheckedCreateWithoutDecksInput> | RoomCreateWithoutDecksInput[] | RoomUncheckedCreateWithoutDecksInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutDecksInput | RoomCreateOrConnectWithoutDecksInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
  }

  export type BakuganUncheckedCreateNestedManyWithoutDeckInput = {
    create?: XOR<BakuganCreateWithoutDeckInput, BakuganUncheckedCreateWithoutDeckInput> | BakuganCreateWithoutDeckInput[] | BakuganUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutDeckInput | BakuganCreateOrConnectWithoutDeckInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
  }

  export type AbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput = {
    create?: XOR<AbilityCardDeckCreateWithoutDeckInput, AbilityCardDeckUncheckedCreateWithoutDeckInput> | AbilityCardDeckCreateWithoutDeckInput[] | AbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutDeckInput | AbilityCardDeckCreateOrConnectWithoutDeckInput[]
    createMany?: AbilityCardDeckCreateManyDeckInputEnvelope
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
  }

  export type ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput> | ExclusiveAbilityCardDeckCreateWithoutDeckInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyDeckInputEnvelope
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
  }

  export type GateCardDeckUncheckedCreateNestedManyWithoutDeckInput = {
    create?: XOR<GateCardDeckCreateWithoutDeckInput, GateCardDeckUncheckedCreateWithoutDeckInput> | GateCardDeckCreateWithoutDeckInput[] | GateCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutDeckInput | GateCardDeckCreateOrConnectWithoutDeckInput[]
    createMany?: GateCardDeckCreateManyDeckInputEnvelope
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
  }

  export type RoomUncheckedCreateNestedManyWithoutDecksInput = {
    create?: XOR<RoomCreateWithoutDecksInput, RoomUncheckedCreateWithoutDecksInput> | RoomCreateWithoutDecksInput[] | RoomUncheckedCreateWithoutDecksInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutDecksInput | RoomCreateOrConnectWithoutDecksInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutDeckNestedInput = {
    create?: XOR<UserCreateWithoutDeckInput, UserUncheckedCreateWithoutDeckInput>
    connectOrCreate?: UserCreateOrConnectWithoutDeckInput
    upsert?: UserUpsertWithoutDeckInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutDeckInput, UserUpdateWithoutDeckInput>, UserUncheckedUpdateWithoutDeckInput>
  }

  export type BakuganUpdateManyWithoutDeckNestedInput = {
    create?: XOR<BakuganCreateWithoutDeckInput, BakuganUncheckedCreateWithoutDeckInput> | BakuganCreateWithoutDeckInput[] | BakuganUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutDeckInput | BakuganCreateOrConnectWithoutDeckInput[]
    upsert?: BakuganUpsertWithWhereUniqueWithoutDeckInput | BakuganUpsertWithWhereUniqueWithoutDeckInput[]
    set?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    disconnect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    delete?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    update?: BakuganUpdateWithWhereUniqueWithoutDeckInput | BakuganUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: BakuganUpdateManyWithWhereWithoutDeckInput | BakuganUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: BakuganScalarWhereInput | BakuganScalarWhereInput[]
  }

  export type AbilityCardDeckUpdateManyWithoutDeckNestedInput = {
    create?: XOR<AbilityCardDeckCreateWithoutDeckInput, AbilityCardDeckUncheckedCreateWithoutDeckInput> | AbilityCardDeckCreateWithoutDeckInput[] | AbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutDeckInput | AbilityCardDeckCreateOrConnectWithoutDeckInput[]
    upsert?: AbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput | AbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput[]
    createMany?: AbilityCardDeckCreateManyDeckInputEnvelope
    set?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    disconnect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    delete?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    update?: AbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput | AbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: AbilityCardDeckUpdateManyWithWhereWithoutDeckInput | AbilityCardDeckUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: AbilityCardDeckScalarWhereInput | AbilityCardDeckScalarWhereInput[]
  }

  export type ExclusiveAbilityCardDeckUpdateManyWithoutDeckNestedInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput> | ExclusiveAbilityCardDeckCreateWithoutDeckInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput[]
    upsert?: ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput | ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyDeckInputEnvelope
    set?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    disconnect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    delete?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    update?: ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput | ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutDeckInput | ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: ExclusiveAbilityCardDeckScalarWhereInput | ExclusiveAbilityCardDeckScalarWhereInput[]
  }

  export type GateCardDeckUpdateManyWithoutDeckNestedInput = {
    create?: XOR<GateCardDeckCreateWithoutDeckInput, GateCardDeckUncheckedCreateWithoutDeckInput> | GateCardDeckCreateWithoutDeckInput[] | GateCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutDeckInput | GateCardDeckCreateOrConnectWithoutDeckInput[]
    upsert?: GateCardDeckUpsertWithWhereUniqueWithoutDeckInput | GateCardDeckUpsertWithWhereUniqueWithoutDeckInput[]
    createMany?: GateCardDeckCreateManyDeckInputEnvelope
    set?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    disconnect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    delete?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    update?: GateCardDeckUpdateWithWhereUniqueWithoutDeckInput | GateCardDeckUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: GateCardDeckUpdateManyWithWhereWithoutDeckInput | GateCardDeckUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: GateCardDeckScalarWhereInput | GateCardDeckScalarWhereInput[]
  }

  export type RoomUpdateManyWithoutDecksNestedInput = {
    create?: XOR<RoomCreateWithoutDecksInput, RoomUncheckedCreateWithoutDecksInput> | RoomCreateWithoutDecksInput[] | RoomUncheckedCreateWithoutDecksInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutDecksInput | RoomCreateOrConnectWithoutDecksInput[]
    upsert?: RoomUpsertWithWhereUniqueWithoutDecksInput | RoomUpsertWithWhereUniqueWithoutDecksInput[]
    set?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    disconnect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    delete?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    update?: RoomUpdateWithWhereUniqueWithoutDecksInput | RoomUpdateWithWhereUniqueWithoutDecksInput[]
    updateMany?: RoomUpdateManyWithWhereWithoutDecksInput | RoomUpdateManyWithWhereWithoutDecksInput[]
    deleteMany?: RoomScalarWhereInput | RoomScalarWhereInput[]
  }

  export type BakuganUncheckedUpdateManyWithoutDeckNestedInput = {
    create?: XOR<BakuganCreateWithoutDeckInput, BakuganUncheckedCreateWithoutDeckInput> | BakuganCreateWithoutDeckInput[] | BakuganUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: BakuganCreateOrConnectWithoutDeckInput | BakuganCreateOrConnectWithoutDeckInput[]
    upsert?: BakuganUpsertWithWhereUniqueWithoutDeckInput | BakuganUpsertWithWhereUniqueWithoutDeckInput[]
    set?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    disconnect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    delete?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    connect?: BakuganWhereUniqueInput | BakuganWhereUniqueInput[]
    update?: BakuganUpdateWithWhereUniqueWithoutDeckInput | BakuganUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: BakuganUpdateManyWithWhereWithoutDeckInput | BakuganUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: BakuganScalarWhereInput | BakuganScalarWhereInput[]
  }

  export type AbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput = {
    create?: XOR<AbilityCardDeckCreateWithoutDeckInput, AbilityCardDeckUncheckedCreateWithoutDeckInput> | AbilityCardDeckCreateWithoutDeckInput[] | AbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: AbilityCardDeckCreateOrConnectWithoutDeckInput | AbilityCardDeckCreateOrConnectWithoutDeckInput[]
    upsert?: AbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput | AbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput[]
    createMany?: AbilityCardDeckCreateManyDeckInputEnvelope
    set?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    disconnect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    delete?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    connect?: AbilityCardDeckWhereUniqueInput | AbilityCardDeckWhereUniqueInput[]
    update?: AbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput | AbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: AbilityCardDeckUpdateManyWithWhereWithoutDeckInput | AbilityCardDeckUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: AbilityCardDeckScalarWhereInput | AbilityCardDeckScalarWhereInput[]
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput = {
    create?: XOR<ExclusiveAbilityCardDeckCreateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput> | ExclusiveAbilityCardDeckCreateWithoutDeckInput[] | ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput | ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput[]
    upsert?: ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput | ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput[]
    createMany?: ExclusiveAbilityCardDeckCreateManyDeckInputEnvelope
    set?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    disconnect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    delete?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    connect?: ExclusiveAbilityCardDeckWhereUniqueInput | ExclusiveAbilityCardDeckWhereUniqueInput[]
    update?: ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput | ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutDeckInput | ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: ExclusiveAbilityCardDeckScalarWhereInput | ExclusiveAbilityCardDeckScalarWhereInput[]
  }

  export type GateCardDeckUncheckedUpdateManyWithoutDeckNestedInput = {
    create?: XOR<GateCardDeckCreateWithoutDeckInput, GateCardDeckUncheckedCreateWithoutDeckInput> | GateCardDeckCreateWithoutDeckInput[] | GateCardDeckUncheckedCreateWithoutDeckInput[]
    connectOrCreate?: GateCardDeckCreateOrConnectWithoutDeckInput | GateCardDeckCreateOrConnectWithoutDeckInput[]
    upsert?: GateCardDeckUpsertWithWhereUniqueWithoutDeckInput | GateCardDeckUpsertWithWhereUniqueWithoutDeckInput[]
    createMany?: GateCardDeckCreateManyDeckInputEnvelope
    set?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    disconnect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    delete?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    connect?: GateCardDeckWhereUniqueInput | GateCardDeckWhereUniqueInput[]
    update?: GateCardDeckUpdateWithWhereUniqueWithoutDeckInput | GateCardDeckUpdateWithWhereUniqueWithoutDeckInput[]
    updateMany?: GateCardDeckUpdateManyWithWhereWithoutDeckInput | GateCardDeckUpdateManyWithWhereWithoutDeckInput[]
    deleteMany?: GateCardDeckScalarWhereInput | GateCardDeckScalarWhereInput[]
  }

  export type RoomUncheckedUpdateManyWithoutDecksNestedInput = {
    create?: XOR<RoomCreateWithoutDecksInput, RoomUncheckedCreateWithoutDecksInput> | RoomCreateWithoutDecksInput[] | RoomUncheckedCreateWithoutDecksInput[]
    connectOrCreate?: RoomCreateOrConnectWithoutDecksInput | RoomCreateOrConnectWithoutDecksInput[]
    upsert?: RoomUpsertWithWhereUniqueWithoutDecksInput | RoomUpsertWithWhereUniqueWithoutDecksInput[]
    set?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    disconnect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    delete?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    connect?: RoomWhereUniqueInput | RoomWhereUniqueInput[]
    update?: RoomUpdateWithWhereUniqueWithoutDecksInput | RoomUpdateWithWhereUniqueWithoutDecksInput[]
    updateMany?: RoomUpdateManyWithWhereWithoutDecksInput | RoomUpdateManyWithWhereWithoutDecksInput[]
    deleteMany?: RoomScalarWhereInput | RoomScalarWhereInput[]
  }

  export type AbilityCardCreateNestedOneWithoutAbilityCardDeckInput = {
    create?: XOR<AbilityCardCreateWithoutAbilityCardDeckInput, AbilityCardUncheckedCreateWithoutAbilityCardDeckInput>
    connectOrCreate?: AbilityCardCreateOrConnectWithoutAbilityCardDeckInput
    connect?: AbilityCardWhereUniqueInput
  }

  export type DeckCreateNestedOneWithoutAbilityCardDeckInput = {
    create?: XOR<DeckCreateWithoutAbilityCardDeckInput, DeckUncheckedCreateWithoutAbilityCardDeckInput>
    connectOrCreate?: DeckCreateOrConnectWithoutAbilityCardDeckInput
    connect?: DeckWhereUniqueInput
  }

  export type AbilityCardUpdateOneRequiredWithoutAbilityCardDeckNestedInput = {
    create?: XOR<AbilityCardCreateWithoutAbilityCardDeckInput, AbilityCardUncheckedCreateWithoutAbilityCardDeckInput>
    connectOrCreate?: AbilityCardCreateOrConnectWithoutAbilityCardDeckInput
    upsert?: AbilityCardUpsertWithoutAbilityCardDeckInput
    connect?: AbilityCardWhereUniqueInput
    update?: XOR<XOR<AbilityCardUpdateToOneWithWhereWithoutAbilityCardDeckInput, AbilityCardUpdateWithoutAbilityCardDeckInput>, AbilityCardUncheckedUpdateWithoutAbilityCardDeckInput>
  }

  export type DeckUpdateOneRequiredWithoutAbilityCardDeckNestedInput = {
    create?: XOR<DeckCreateWithoutAbilityCardDeckInput, DeckUncheckedCreateWithoutAbilityCardDeckInput>
    connectOrCreate?: DeckCreateOrConnectWithoutAbilityCardDeckInput
    upsert?: DeckUpsertWithoutAbilityCardDeckInput
    connect?: DeckWhereUniqueInput
    update?: XOR<XOR<DeckUpdateToOneWithWhereWithoutAbilityCardDeckInput, DeckUpdateWithoutAbilityCardDeckInput>, DeckUncheckedUpdateWithoutAbilityCardDeckInput>
  }

  export type ExclusivesAbilityCardsCreateNestedOneWithoutExclusiveAbilityCardDeckInput = {
    create?: XOR<ExclusivesAbilityCardsCreateWithoutExclusiveAbilityCardDeckInput, ExclusivesAbilityCardsUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
    connectOrCreate?: ExclusivesAbilityCardsCreateOrConnectWithoutExclusiveAbilityCardDeckInput
    connect?: ExclusivesAbilityCardsWhereUniqueInput
  }

  export type DeckCreateNestedOneWithoutExclusiveAbilityCardDeckInput = {
    create?: XOR<DeckCreateWithoutExclusiveAbilityCardDeckInput, DeckUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
    connectOrCreate?: DeckCreateOrConnectWithoutExclusiveAbilityCardDeckInput
    connect?: DeckWhereUniqueInput
  }

  export type ExclusivesAbilityCardsUpdateOneRequiredWithoutExclusiveAbilityCardDeckNestedInput = {
    create?: XOR<ExclusivesAbilityCardsCreateWithoutExclusiveAbilityCardDeckInput, ExclusivesAbilityCardsUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
    connectOrCreate?: ExclusivesAbilityCardsCreateOrConnectWithoutExclusiveAbilityCardDeckInput
    upsert?: ExclusivesAbilityCardsUpsertWithoutExclusiveAbilityCardDeckInput
    connect?: ExclusivesAbilityCardsWhereUniqueInput
    update?: XOR<XOR<ExclusivesAbilityCardsUpdateToOneWithWhereWithoutExclusiveAbilityCardDeckInput, ExclusivesAbilityCardsUpdateWithoutExclusiveAbilityCardDeckInput>, ExclusivesAbilityCardsUncheckedUpdateWithoutExclusiveAbilityCardDeckInput>
  }

  export type DeckUpdateOneRequiredWithoutExclusiveAbilityCardDeckNestedInput = {
    create?: XOR<DeckCreateWithoutExclusiveAbilityCardDeckInput, DeckUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
    connectOrCreate?: DeckCreateOrConnectWithoutExclusiveAbilityCardDeckInput
    upsert?: DeckUpsertWithoutExclusiveAbilityCardDeckInput
    connect?: DeckWhereUniqueInput
    update?: XOR<XOR<DeckUpdateToOneWithWhereWithoutExclusiveAbilityCardDeckInput, DeckUpdateWithoutExclusiveAbilityCardDeckInput>, DeckUncheckedUpdateWithoutExclusiveAbilityCardDeckInput>
  }

  export type GateCardsCreateNestedOneWithoutGateCardDeckInput = {
    create?: XOR<GateCardsCreateWithoutGateCardDeckInput, GateCardsUncheckedCreateWithoutGateCardDeckInput>
    connectOrCreate?: GateCardsCreateOrConnectWithoutGateCardDeckInput
    connect?: GateCardsWhereUniqueInput
  }

  export type DeckCreateNestedOneWithoutGateCardDeckInput = {
    create?: XOR<DeckCreateWithoutGateCardDeckInput, DeckUncheckedCreateWithoutGateCardDeckInput>
    connectOrCreate?: DeckCreateOrConnectWithoutGateCardDeckInput
    connect?: DeckWhereUniqueInput
  }

  export type GateCardsUpdateOneRequiredWithoutGateCardDeckNestedInput = {
    create?: XOR<GateCardsCreateWithoutGateCardDeckInput, GateCardsUncheckedCreateWithoutGateCardDeckInput>
    connectOrCreate?: GateCardsCreateOrConnectWithoutGateCardDeckInput
    upsert?: GateCardsUpsertWithoutGateCardDeckInput
    connect?: GateCardsWhereUniqueInput
    update?: XOR<XOR<GateCardsUpdateToOneWithWhereWithoutGateCardDeckInput, GateCardsUpdateWithoutGateCardDeckInput>, GateCardsUncheckedUpdateWithoutGateCardDeckInput>
  }

  export type DeckUpdateOneRequiredWithoutGateCardDeckNestedInput = {
    create?: XOR<DeckCreateWithoutGateCardDeckInput, DeckUncheckedCreateWithoutGateCardDeckInput>
    connectOrCreate?: DeckCreateOrConnectWithoutGateCardDeckInput
    upsert?: DeckUpsertWithoutGateCardDeckInput
    connect?: DeckWhereUniqueInput
    update?: XOR<XOR<DeckUpdateToOneWithWhereWithoutGateCardDeckInput, DeckUpdateWithoutGateCardDeckInput>, DeckUncheckedUpdateWithoutGateCardDeckInput>
  }

  export type UserCreateNestedManyWithoutRoomsInput = {
    create?: XOR<UserCreateWithoutRoomsInput, UserUncheckedCreateWithoutRoomsInput> | UserCreateWithoutRoomsInput[] | UserUncheckedCreateWithoutRoomsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoomsInput | UserCreateOrConnectWithoutRoomsInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type DeckCreateNestedManyWithoutRoomInput = {
    create?: XOR<DeckCreateWithoutRoomInput, DeckUncheckedCreateWithoutRoomInput> | DeckCreateWithoutRoomInput[] | DeckUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutRoomInput | DeckCreateOrConnectWithoutRoomInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutVictoriesInput = {
    create?: XOR<UserCreateWithoutVictoriesInput, UserUncheckedCreateWithoutVictoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVictoriesInput
    connect?: UserWhereUniqueInput
  }

  export type UserUncheckedCreateNestedManyWithoutRoomsInput = {
    create?: XOR<UserCreateWithoutRoomsInput, UserUncheckedCreateWithoutRoomsInput> | UserCreateWithoutRoomsInput[] | UserUncheckedCreateWithoutRoomsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoomsInput | UserCreateOrConnectWithoutRoomsInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type DeckUncheckedCreateNestedManyWithoutRoomInput = {
    create?: XOR<DeckCreateWithoutRoomInput, DeckUncheckedCreateWithoutRoomInput> | DeckCreateWithoutRoomInput[] | DeckUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutRoomInput | DeckCreateOrConnectWithoutRoomInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
  }

  export type UserUpdateManyWithoutRoomsNestedInput = {
    create?: XOR<UserCreateWithoutRoomsInput, UserUncheckedCreateWithoutRoomsInput> | UserCreateWithoutRoomsInput[] | UserUncheckedCreateWithoutRoomsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoomsInput | UserCreateOrConnectWithoutRoomsInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoomsInput | UserUpsertWithWhereUniqueWithoutRoomsInput[]
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoomsInput | UserUpdateWithWhereUniqueWithoutRoomsInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoomsInput | UserUpdateManyWithWhereWithoutRoomsInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type DeckUpdateManyWithoutRoomNestedInput = {
    create?: XOR<DeckCreateWithoutRoomInput, DeckUncheckedCreateWithoutRoomInput> | DeckCreateWithoutRoomInput[] | DeckUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutRoomInput | DeckCreateOrConnectWithoutRoomInput[]
    upsert?: DeckUpsertWithWhereUniqueWithoutRoomInput | DeckUpsertWithWhereUniqueWithoutRoomInput[]
    set?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    disconnect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    delete?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    update?: DeckUpdateWithWhereUniqueWithoutRoomInput | DeckUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: DeckUpdateManyWithWhereWithoutRoomInput | DeckUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: DeckScalarWhereInput | DeckScalarWhereInput[]
  }

  export type UserUpdateOneWithoutVictoriesNestedInput = {
    create?: XOR<UserCreateWithoutVictoriesInput, UserUncheckedCreateWithoutVictoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutVictoriesInput
    upsert?: UserUpsertWithoutVictoriesInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutVictoriesInput, UserUpdateWithoutVictoriesInput>, UserUncheckedUpdateWithoutVictoriesInput>
  }

  export type UserUncheckedUpdateManyWithoutRoomsNestedInput = {
    create?: XOR<UserCreateWithoutRoomsInput, UserUncheckedCreateWithoutRoomsInput> | UserCreateWithoutRoomsInput[] | UserUncheckedCreateWithoutRoomsInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoomsInput | UserCreateOrConnectWithoutRoomsInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoomsInput | UserUpsertWithWhereUniqueWithoutRoomsInput[]
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoomsInput | UserUpdateWithWhereUniqueWithoutRoomsInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoomsInput | UserUpdateManyWithWhereWithoutRoomsInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type DeckUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: XOR<DeckCreateWithoutRoomInput, DeckUncheckedCreateWithoutRoomInput> | DeckCreateWithoutRoomInput[] | DeckUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: DeckCreateOrConnectWithoutRoomInput | DeckCreateOrConnectWithoutRoomInput[]
    upsert?: DeckUpsertWithWhereUniqueWithoutRoomInput | DeckUpsertWithWhereUniqueWithoutRoomInput[]
    set?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    disconnect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    delete?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    connect?: DeckWhereUniqueInput | DeckWhereUniqueInput[]
    update?: DeckUpdateWithWhereUniqueWithoutRoomInput | DeckUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: DeckUpdateManyWithWhereWithoutRoomInput | DeckUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: DeckScalarWhereInput | DeckScalarWhereInput[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedEnumRolesFilter<$PrismaModel = never> = {
    equals?: $Enums.Roles | EnumRolesFieldRefInput<$PrismaModel>
    in?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    notIn?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    not?: NestedEnumRolesFilter<$PrismaModel> | $Enums.Roles
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumRolesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Roles | EnumRolesFieldRefInput<$PrismaModel>
    in?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    notIn?: $Enums.Roles[] | ListEnumRolesFieldRefInput<$PrismaModel>
    not?: NestedEnumRolesWithAggregatesFilter<$PrismaModel> | $Enums.Roles
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRolesFilter<$PrismaModel>
    _max?: NestedEnumRolesFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumAttributFilter<$PrismaModel = never> = {
    equals?: $Enums.Attribut | EnumAttributFieldRefInput<$PrismaModel>
    in?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    notIn?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    not?: NestedEnumAttributFilter<$PrismaModel> | $Enums.Attribut
  }

  export type NestedEnumAttributWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Attribut | EnumAttributFieldRefInput<$PrismaModel>
    in?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    notIn?: $Enums.Attribut[] | ListEnumAttributFieldRefInput<$PrismaModel>
    not?: NestedEnumAttributWithAggregatesFilter<$PrismaModel> | $Enums.Attribut
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAttributFilter<$PrismaModel>
    _max?: NestedEnumAttributFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type SessionCreateWithoutUserInput = {
    id: string
    expiresAt: Date | string
    token: string
    createdAt: Date | string
    updatedAt: Date | string
    ipAddress?: string | null
    userAgent?: string | null
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id: string
    expiresAt: Date | string
    token: string
    createdAt: Date | string
    updatedAt: Date | string
    ipAddress?: string | null
    userAgent?: string | null
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AccountCreateWithoutUserInput = {
    id: string
    accountId: string
    providerId: string
    accessToken?: string | null
    refreshToken?: string | null
    idToken?: string | null
    accessTokenExpiresAt?: Date | string | null
    refreshTokenExpiresAt?: Date | string | null
    scope?: string | null
    password?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type AccountUncheckedCreateWithoutUserInput = {
    id: string
    accountId: string
    providerId: string
    accessToken?: string | null
    refreshToken?: string | null
    idToken?: string | null
    accessTokenExpiresAt?: Date | string | null
    refreshTokenExpiresAt?: Date | string | null
    scope?: string | null
    password?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type AccountCreateOrConnectWithoutUserInput = {
    where: AccountWhereUniqueInput
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountCreateManyUserInputEnvelope = {
    data: AccountCreateManyUserInput | AccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type DeckCreateWithoutUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    bakugans?: BakuganCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckCreateNestedManyWithoutDeckInput
    Room?: RoomCreateNestedManyWithoutDecksInput
  }

  export type DeckUncheckedCreateWithoutUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    bakugans?: BakuganUncheckedCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckUncheckedCreateNestedManyWithoutDeckInput
    Room?: RoomUncheckedCreateNestedManyWithoutDecksInput
  }

  export type DeckCreateOrConnectWithoutUserInput = {
    where: DeckWhereUniqueInput
    create: XOR<DeckCreateWithoutUserInput, DeckUncheckedCreateWithoutUserInput>
  }

  export type DeckCreateManyUserInputEnvelope = {
    data: DeckCreateManyUserInput | DeckCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RoomCreateWithoutPlayersInput = {
    id?: string
    finished?: boolean
    decks?: DeckCreateNestedManyWithoutRoomInput
    winner?: UserCreateNestedOneWithoutVictoriesInput
  }

  export type RoomUncheckedCreateWithoutPlayersInput = {
    id?: string
    finished?: boolean
    winnerId?: string | null
    decks?: DeckUncheckedCreateNestedManyWithoutRoomInput
  }

  export type RoomCreateOrConnectWithoutPlayersInput = {
    where: RoomWhereUniqueInput
    create: XOR<RoomCreateWithoutPlayersInput, RoomUncheckedCreateWithoutPlayersInput>
  }

  export type RoomCreateWithoutWinnerInput = {
    id?: string
    finished?: boolean
    players?: UserCreateNestedManyWithoutRoomsInput
    decks?: DeckCreateNestedManyWithoutRoomInput
  }

  export type RoomUncheckedCreateWithoutWinnerInput = {
    id?: string
    finished?: boolean
    players?: UserUncheckedCreateNestedManyWithoutRoomsInput
    decks?: DeckUncheckedCreateNestedManyWithoutRoomInput
  }

  export type RoomCreateOrConnectWithoutWinnerInput = {
    where: RoomWhereUniqueInput
    create: XOR<RoomCreateWithoutWinnerInput, RoomUncheckedCreateWithoutWinnerInput>
  }

  export type RoomCreateManyWinnerInputEnvelope = {
    data: RoomCreateManyWinnerInput | RoomCreateManyWinnerInput[]
    skipDuplicates?: boolean
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    token?: StringFilter<"Session"> | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
    updatedAt?: DateTimeFilter<"Session"> | Date | string
    ipAddress?: StringNullableFilter<"Session"> | string | null
    userAgent?: StringNullableFilter<"Session"> | string | null
    userId?: StringFilter<"Session"> | string
  }

  export type AccountUpsertWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    update: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountUpdateWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    data: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
  }

  export type AccountUpdateManyWithWhereWithoutUserInput = {
    where: AccountScalarWhereInput
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyWithoutUserInput>
  }

  export type AccountScalarWhereInput = {
    AND?: AccountScalarWhereInput | AccountScalarWhereInput[]
    OR?: AccountScalarWhereInput[]
    NOT?: AccountScalarWhereInput | AccountScalarWhereInput[]
    id?: StringFilter<"Account"> | string
    accountId?: StringFilter<"Account"> | string
    providerId?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    accessToken?: StringNullableFilter<"Account"> | string | null
    refreshToken?: StringNullableFilter<"Account"> | string | null
    idToken?: StringNullableFilter<"Account"> | string | null
    accessTokenExpiresAt?: DateTimeNullableFilter<"Account"> | Date | string | null
    refreshTokenExpiresAt?: DateTimeNullableFilter<"Account"> | Date | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    password?: StringNullableFilter<"Account"> | string | null
    createdAt?: DateTimeFilter<"Account"> | Date | string
    updatedAt?: DateTimeFilter<"Account"> | Date | string
  }

  export type DeckUpsertWithWhereUniqueWithoutUserInput = {
    where: DeckWhereUniqueInput
    update: XOR<DeckUpdateWithoutUserInput, DeckUncheckedUpdateWithoutUserInput>
    create: XOR<DeckCreateWithoutUserInput, DeckUncheckedCreateWithoutUserInput>
  }

  export type DeckUpdateWithWhereUniqueWithoutUserInput = {
    where: DeckWhereUniqueInput
    data: XOR<DeckUpdateWithoutUserInput, DeckUncheckedUpdateWithoutUserInput>
  }

  export type DeckUpdateManyWithWhereWithoutUserInput = {
    where: DeckScalarWhereInput
    data: XOR<DeckUpdateManyMutationInput, DeckUncheckedUpdateManyWithoutUserInput>
  }

  export type DeckScalarWhereInput = {
    AND?: DeckScalarWhereInput | DeckScalarWhereInput[]
    OR?: DeckScalarWhereInput[]
    NOT?: DeckScalarWhereInput | DeckScalarWhereInput[]
    id?: StringFilter<"Deck"> | string
    name?: StringFilter<"Deck"> | string
    userId?: StringFilter<"Deck"> | string
    createdAt?: DateTimeFilter<"Deck"> | Date | string
    updatedAt?: DateTimeFilter<"Deck"> | Date | string
    roomId?: StringNullableFilter<"Deck"> | string | null
  }

  export type RoomUpsertWithWhereUniqueWithoutPlayersInput = {
    where: RoomWhereUniqueInput
    update: XOR<RoomUpdateWithoutPlayersInput, RoomUncheckedUpdateWithoutPlayersInput>
    create: XOR<RoomCreateWithoutPlayersInput, RoomUncheckedCreateWithoutPlayersInput>
  }

  export type RoomUpdateWithWhereUniqueWithoutPlayersInput = {
    where: RoomWhereUniqueInput
    data: XOR<RoomUpdateWithoutPlayersInput, RoomUncheckedUpdateWithoutPlayersInput>
  }

  export type RoomUpdateManyWithWhereWithoutPlayersInput = {
    where: RoomScalarWhereInput
    data: XOR<RoomUpdateManyMutationInput, RoomUncheckedUpdateManyWithoutPlayersInput>
  }

  export type RoomScalarWhereInput = {
    AND?: RoomScalarWhereInput | RoomScalarWhereInput[]
    OR?: RoomScalarWhereInput[]
    NOT?: RoomScalarWhereInput | RoomScalarWhereInput[]
    id?: StringFilter<"Room"> | string
    finished?: BoolFilter<"Room"> | boolean
    winnerId?: StringNullableFilter<"Room"> | string | null
  }

  export type RoomUpsertWithWhereUniqueWithoutWinnerInput = {
    where: RoomWhereUniqueInput
    update: XOR<RoomUpdateWithoutWinnerInput, RoomUncheckedUpdateWithoutWinnerInput>
    create: XOR<RoomCreateWithoutWinnerInput, RoomUncheckedCreateWithoutWinnerInput>
  }

  export type RoomUpdateWithWhereUniqueWithoutWinnerInput = {
    where: RoomWhereUniqueInput
    data: XOR<RoomUpdateWithoutWinnerInput, RoomUncheckedUpdateWithoutWinnerInput>
  }

  export type RoomUpdateManyWithWhereWithoutWinnerInput = {
    where: RoomScalarWhereInput
    data: XOR<RoomUpdateManyMutationInput, RoomUncheckedUpdateManyWithoutWinnerInput>
  }

  export type UserCreateWithoutSessionsInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    Deck?: DeckCreateNestedManyWithoutUserInput
    Rooms?: RoomCreateNestedManyWithoutPlayersInput
    victories?: RoomCreateNestedManyWithoutWinnerInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    Deck?: DeckUncheckedCreateNestedManyWithoutUserInput
    Rooms?: RoomUncheckedCreateNestedManyWithoutPlayersInput
    victories?: RoomUncheckedCreateNestedManyWithoutWinnerInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    Deck?: DeckUpdateManyWithoutUserNestedInput
    Rooms?: RoomUpdateManyWithoutPlayersNestedInput
    victories?: RoomUpdateManyWithoutWinnerNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    Deck?: DeckUncheckedUpdateManyWithoutUserNestedInput
    Rooms?: RoomUncheckedUpdateManyWithoutPlayersNestedInput
    victories?: RoomUncheckedUpdateManyWithoutWinnerNestedInput
  }

  export type UserCreateWithoutAccountsInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    Deck?: DeckCreateNestedManyWithoutUserInput
    Rooms?: RoomCreateNestedManyWithoutPlayersInput
    victories?: RoomCreateNestedManyWithoutWinnerInput
  }

  export type UserUncheckedCreateWithoutAccountsInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    Deck?: DeckUncheckedCreateNestedManyWithoutUserInput
    Rooms?: RoomUncheckedCreateNestedManyWithoutPlayersInput
    victories?: RoomUncheckedCreateNestedManyWithoutWinnerInput
  }

  export type UserCreateOrConnectWithoutAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
  }

  export type UserUpsertWithoutAccountsInput = {
    update: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    Deck?: DeckUpdateManyWithoutUserNestedInput
    Rooms?: RoomUpdateManyWithoutPlayersNestedInput
    victories?: RoomUpdateManyWithoutWinnerNestedInput
  }

  export type UserUncheckedUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    Deck?: DeckUncheckedUpdateManyWithoutUserNestedInput
    Rooms?: RoomUncheckedUpdateManyWithoutPlayersNestedInput
    victories?: RoomUncheckedUpdateManyWithoutWinnerNestedInput
  }

  export type ExclusivesAbilityCardsCreateWithoutBakuganInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutExclusiveAbilityCardsInput
  }

  export type ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    createdAt?: Date | string
    updatedAt?: Date | string
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutExclusiveAbilityCardsInput
  }

  export type ExclusivesAbilityCardsCreateOrConnectWithoutBakuganInput = {
    where: ExclusivesAbilityCardsWhereUniqueInput
    create: XOR<ExclusivesAbilityCardsCreateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput>
  }

  export type DeckCreateWithoutBakugansInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    user: UserCreateNestedOneWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckCreateNestedManyWithoutDeckInput
    Room?: RoomCreateNestedManyWithoutDecksInput
  }

  export type DeckUncheckedCreateWithoutBakugansInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    AbilityCardDeck?: AbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckUncheckedCreateNestedManyWithoutDeckInput
    Room?: RoomUncheckedCreateNestedManyWithoutDecksInput
  }

  export type DeckCreateOrConnectWithoutBakugansInput = {
    where: DeckWhereUniqueInput
    create: XOR<DeckCreateWithoutBakugansInput, DeckUncheckedCreateWithoutBakugansInput>
  }

  export type ExclusivesAbilityCardsUpsertWithWhereUniqueWithoutBakuganInput = {
    where: ExclusivesAbilityCardsWhereUniqueInput
    update: XOR<ExclusivesAbilityCardsUpdateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedUpdateWithoutBakuganInput>
    create: XOR<ExclusivesAbilityCardsCreateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedCreateWithoutBakuganInput>
  }

  export type ExclusivesAbilityCardsUpdateWithWhereUniqueWithoutBakuganInput = {
    where: ExclusivesAbilityCardsWhereUniqueInput
    data: XOR<ExclusivesAbilityCardsUpdateWithoutBakuganInput, ExclusivesAbilityCardsUncheckedUpdateWithoutBakuganInput>
  }

  export type ExclusivesAbilityCardsUpdateManyWithWhereWithoutBakuganInput = {
    where: ExclusivesAbilityCardsScalarWhereInput
    data: XOR<ExclusivesAbilityCardsUpdateManyMutationInput, ExclusivesAbilityCardsUncheckedUpdateManyWithoutBakuganInput>
  }

  export type ExclusivesAbilityCardsScalarWhereInput = {
    AND?: ExclusivesAbilityCardsScalarWhereInput | ExclusivesAbilityCardsScalarWhereInput[]
    OR?: ExclusivesAbilityCardsScalarWhereInput[]
    NOT?: ExclusivesAbilityCardsScalarWhereInput | ExclusivesAbilityCardsScalarWhereInput[]
    id?: StringFilter<"ExclusivesAbilityCards"> | string
    nom?: StringFilter<"ExclusivesAbilityCards"> | string
    description?: StringFilter<"ExclusivesAbilityCards"> | string
    maxPerDeck?: IntFilter<"ExclusivesAbilityCards"> | number
    key?: StringFilter<"ExclusivesAbilityCards"> | string
    createdAt?: DateTimeFilter<"ExclusivesAbilityCards"> | Date | string
    updatedAt?: DateTimeFilter<"ExclusivesAbilityCards"> | Date | string
  }

  export type DeckUpsertWithWhereUniqueWithoutBakugansInput = {
    where: DeckWhereUniqueInput
    update: XOR<DeckUpdateWithoutBakugansInput, DeckUncheckedUpdateWithoutBakugansInput>
    create: XOR<DeckCreateWithoutBakugansInput, DeckUncheckedCreateWithoutBakugansInput>
  }

  export type DeckUpdateWithWhereUniqueWithoutBakugansInput = {
    where: DeckWhereUniqueInput
    data: XOR<DeckUpdateWithoutBakugansInput, DeckUncheckedUpdateWithoutBakugansInput>
  }

  export type DeckUpdateManyWithWhereWithoutBakugansInput = {
    where: DeckScalarWhereInput
    data: XOR<DeckUpdateManyMutationInput, DeckUncheckedUpdateManyWithoutBakugansInput>
  }

  export type AbilityCardDeckCreateWithoutAbilityCardInput = {
    id?: string
    deck: DeckCreateNestedOneWithoutAbilityCardDeckInput
  }

  export type AbilityCardDeckUncheckedCreateWithoutAbilityCardInput = {
    id?: string
    deckId: string
  }

  export type AbilityCardDeckCreateOrConnectWithoutAbilityCardInput = {
    where: AbilityCardDeckWhereUniqueInput
    create: XOR<AbilityCardDeckCreateWithoutAbilityCardInput, AbilityCardDeckUncheckedCreateWithoutAbilityCardInput>
  }

  export type AbilityCardDeckCreateManyAbilityCardInputEnvelope = {
    data: AbilityCardDeckCreateManyAbilityCardInput | AbilityCardDeckCreateManyAbilityCardInput[]
    skipDuplicates?: boolean
  }

  export type AbilityCardDeckUpsertWithWhereUniqueWithoutAbilityCardInput = {
    where: AbilityCardDeckWhereUniqueInput
    update: XOR<AbilityCardDeckUpdateWithoutAbilityCardInput, AbilityCardDeckUncheckedUpdateWithoutAbilityCardInput>
    create: XOR<AbilityCardDeckCreateWithoutAbilityCardInput, AbilityCardDeckUncheckedCreateWithoutAbilityCardInput>
  }

  export type AbilityCardDeckUpdateWithWhereUniqueWithoutAbilityCardInput = {
    where: AbilityCardDeckWhereUniqueInput
    data: XOR<AbilityCardDeckUpdateWithoutAbilityCardInput, AbilityCardDeckUncheckedUpdateWithoutAbilityCardInput>
  }

  export type AbilityCardDeckUpdateManyWithWhereWithoutAbilityCardInput = {
    where: AbilityCardDeckScalarWhereInput
    data: XOR<AbilityCardDeckUpdateManyMutationInput, AbilityCardDeckUncheckedUpdateManyWithoutAbilityCardInput>
  }

  export type AbilityCardDeckScalarWhereInput = {
    AND?: AbilityCardDeckScalarWhereInput | AbilityCardDeckScalarWhereInput[]
    OR?: AbilityCardDeckScalarWhereInput[]
    NOT?: AbilityCardDeckScalarWhereInput | AbilityCardDeckScalarWhereInput[]
    id?: StringFilter<"AbilityCardDeck"> | string
    abilityCardId?: StringFilter<"AbilityCardDeck"> | string
    deckId?: StringFilter<"AbilityCardDeck"> | string
  }

  export type BakuganCreateWithoutExclusivesAbilityCardsInput = {
    id?: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance?: number
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deckId?: string | null
    Deck?: DeckCreateNestedManyWithoutBakugansInput
  }

  export type BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput = {
    id?: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance?: number
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deckId?: string | null
    Deck?: DeckUncheckedCreateNestedManyWithoutBakugansInput
  }

  export type BakuganCreateOrConnectWithoutExclusivesAbilityCardsInput = {
    where: BakuganWhereUniqueInput
    create: XOR<BakuganCreateWithoutExclusivesAbilityCardsInput, BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput>
  }

  export type ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput = {
    id?: string
    deck: DeckCreateNestedOneWithoutExclusiveAbilityCardDeckInput
  }

  export type ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput = {
    id?: string
    deckId: string
  }

  export type ExclusiveAbilityCardDeckCreateOrConnectWithoutExclusiveAbilityCardsInput = {
    where: ExclusiveAbilityCardDeckWhereUniqueInput
    create: XOR<ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput>
  }

  export type ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInputEnvelope = {
    data: ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInput | ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInput[]
    skipDuplicates?: boolean
  }

  export type BakuganUpsertWithWhereUniqueWithoutExclusivesAbilityCardsInput = {
    where: BakuganWhereUniqueInput
    update: XOR<BakuganUpdateWithoutExclusivesAbilityCardsInput, BakuganUncheckedUpdateWithoutExclusivesAbilityCardsInput>
    create: XOR<BakuganCreateWithoutExclusivesAbilityCardsInput, BakuganUncheckedCreateWithoutExclusivesAbilityCardsInput>
  }

  export type BakuganUpdateWithWhereUniqueWithoutExclusivesAbilityCardsInput = {
    where: BakuganWhereUniqueInput
    data: XOR<BakuganUpdateWithoutExclusivesAbilityCardsInput, BakuganUncheckedUpdateWithoutExclusivesAbilityCardsInput>
  }

  export type BakuganUpdateManyWithWhereWithoutExclusivesAbilityCardsInput = {
    where: BakuganScalarWhereInput
    data: XOR<BakuganUpdateManyMutationInput, BakuganUncheckedUpdateManyWithoutExclusivesAbilityCardsInput>
  }

  export type BakuganScalarWhereInput = {
    AND?: BakuganScalarWhereInput | BakuganScalarWhereInput[]
    OR?: BakuganScalarWhereInput[]
    NOT?: BakuganScalarWhereInput | BakuganScalarWhereInput[]
    id?: StringFilter<"Bakugan"> | string
    nom?: StringFilter<"Bakugan"> | string
    attribut?: EnumAttributFilter<"Bakugan"> | $Enums.Attribut
    niveauDePuissance?: IntFilter<"Bakugan"> | number
    image?: StringFilter<"Bakugan"> | string
    createdAt?: DateTimeFilter<"Bakugan"> | Date | string
    updatedAt?: DateTimeFilter<"Bakugan"> | Date | string
    deckId?: StringNullableFilter<"Bakugan"> | string | null
  }

  export type ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutExclusiveAbilityCardsInput = {
    where: ExclusiveAbilityCardDeckWhereUniqueInput
    update: XOR<ExclusiveAbilityCardDeckUpdateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedUpdateWithoutExclusiveAbilityCardsInput>
    create: XOR<ExclusiveAbilityCardDeckCreateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutExclusiveAbilityCardsInput>
  }

  export type ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutExclusiveAbilityCardsInput = {
    where: ExclusiveAbilityCardDeckWhereUniqueInput
    data: XOR<ExclusiveAbilityCardDeckUpdateWithoutExclusiveAbilityCardsInput, ExclusiveAbilityCardDeckUncheckedUpdateWithoutExclusiveAbilityCardsInput>
  }

  export type ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutExclusiveAbilityCardsInput = {
    where: ExclusiveAbilityCardDeckScalarWhereInput
    data: XOR<ExclusiveAbilityCardDeckUpdateManyMutationInput, ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutExclusiveAbilityCardsInput>
  }

  export type ExclusiveAbilityCardDeckScalarWhereInput = {
    AND?: ExclusiveAbilityCardDeckScalarWhereInput | ExclusiveAbilityCardDeckScalarWhereInput[]
    OR?: ExclusiveAbilityCardDeckScalarWhereInput[]
    NOT?: ExclusiveAbilityCardDeckScalarWhereInput | ExclusiveAbilityCardDeckScalarWhereInput[]
    id?: StringFilter<"ExclusiveAbilityCardDeck"> | string
    exclusiveAbilityCardsId?: StringFilter<"ExclusiveAbilityCardDeck"> | string
    deckId?: StringFilter<"ExclusiveAbilityCardDeck"> | string
  }

  export type GateCardDeckCreateWithoutGateCardsInput = {
    id?: string
    deck: DeckCreateNestedOneWithoutGateCardDeckInput
  }

  export type GateCardDeckUncheckedCreateWithoutGateCardsInput = {
    id?: string
    deckId: string
  }

  export type GateCardDeckCreateOrConnectWithoutGateCardsInput = {
    where: GateCardDeckWhereUniqueInput
    create: XOR<GateCardDeckCreateWithoutGateCardsInput, GateCardDeckUncheckedCreateWithoutGateCardsInput>
  }

  export type GateCardDeckCreateManyGateCardsInputEnvelope = {
    data: GateCardDeckCreateManyGateCardsInput | GateCardDeckCreateManyGateCardsInput[]
    skipDuplicates?: boolean
  }

  export type GateCardDeckUpsertWithWhereUniqueWithoutGateCardsInput = {
    where: GateCardDeckWhereUniqueInput
    update: XOR<GateCardDeckUpdateWithoutGateCardsInput, GateCardDeckUncheckedUpdateWithoutGateCardsInput>
    create: XOR<GateCardDeckCreateWithoutGateCardsInput, GateCardDeckUncheckedCreateWithoutGateCardsInput>
  }

  export type GateCardDeckUpdateWithWhereUniqueWithoutGateCardsInput = {
    where: GateCardDeckWhereUniqueInput
    data: XOR<GateCardDeckUpdateWithoutGateCardsInput, GateCardDeckUncheckedUpdateWithoutGateCardsInput>
  }

  export type GateCardDeckUpdateManyWithWhereWithoutGateCardsInput = {
    where: GateCardDeckScalarWhereInput
    data: XOR<GateCardDeckUpdateManyMutationInput, GateCardDeckUncheckedUpdateManyWithoutGateCardsInput>
  }

  export type GateCardDeckScalarWhereInput = {
    AND?: GateCardDeckScalarWhereInput | GateCardDeckScalarWhereInput[]
    OR?: GateCardDeckScalarWhereInput[]
    NOT?: GateCardDeckScalarWhereInput | GateCardDeckScalarWhereInput[]
    id?: StringFilter<"GateCardDeck"> | string
    gateCardsId?: StringFilter<"GateCardDeck"> | string
    deckId?: StringFilter<"GateCardDeck"> | string
  }

  export type UserCreateWithoutDeckInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    accounts?: AccountCreateNestedManyWithoutUserInput
    Rooms?: RoomCreateNestedManyWithoutPlayersInput
    victories?: RoomCreateNestedManyWithoutWinnerInput
  }

  export type UserUncheckedCreateWithoutDeckInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    Rooms?: RoomUncheckedCreateNestedManyWithoutPlayersInput
    victories?: RoomUncheckedCreateNestedManyWithoutWinnerInput
  }

  export type UserCreateOrConnectWithoutDeckInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutDeckInput, UserUncheckedCreateWithoutDeckInput>
  }

  export type BakuganCreateWithoutDeckInput = {
    id?: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance?: number
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deckId?: string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsCreateNestedManyWithoutBakuganInput
  }

  export type BakuganUncheckedCreateWithoutDeckInput = {
    id?: string
    nom: string
    attribut: $Enums.Attribut
    niveauDePuissance?: number
    image: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deckId?: string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsUncheckedCreateNestedManyWithoutBakuganInput
  }

  export type BakuganCreateOrConnectWithoutDeckInput = {
    where: BakuganWhereUniqueInput
    create: XOR<BakuganCreateWithoutDeckInput, BakuganUncheckedCreateWithoutDeckInput>
  }

  export type AbilityCardDeckCreateWithoutDeckInput = {
    id?: string
    abilityCard: AbilityCardCreateNestedOneWithoutAbilityCardDeckInput
  }

  export type AbilityCardDeckUncheckedCreateWithoutDeckInput = {
    id?: string
    abilityCardId: string
  }

  export type AbilityCardDeckCreateOrConnectWithoutDeckInput = {
    where: AbilityCardDeckWhereUniqueInput
    create: XOR<AbilityCardDeckCreateWithoutDeckInput, AbilityCardDeckUncheckedCreateWithoutDeckInput>
  }

  export type AbilityCardDeckCreateManyDeckInputEnvelope = {
    data: AbilityCardDeckCreateManyDeckInput | AbilityCardDeckCreateManyDeckInput[]
    skipDuplicates?: boolean
  }

  export type ExclusiveAbilityCardDeckCreateWithoutDeckInput = {
    id?: string
    exclusiveAbilityCards: ExclusivesAbilityCardsCreateNestedOneWithoutExclusiveAbilityCardDeckInput
  }

  export type ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput = {
    id?: string
    exclusiveAbilityCardsId: string
  }

  export type ExclusiveAbilityCardDeckCreateOrConnectWithoutDeckInput = {
    where: ExclusiveAbilityCardDeckWhereUniqueInput
    create: XOR<ExclusiveAbilityCardDeckCreateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput>
  }

  export type ExclusiveAbilityCardDeckCreateManyDeckInputEnvelope = {
    data: ExclusiveAbilityCardDeckCreateManyDeckInput | ExclusiveAbilityCardDeckCreateManyDeckInput[]
    skipDuplicates?: boolean
  }

  export type GateCardDeckCreateWithoutDeckInput = {
    id?: string
    gateCards: GateCardsCreateNestedOneWithoutGateCardDeckInput
  }

  export type GateCardDeckUncheckedCreateWithoutDeckInput = {
    id?: string
    gateCardsId: string
  }

  export type GateCardDeckCreateOrConnectWithoutDeckInput = {
    where: GateCardDeckWhereUniqueInput
    create: XOR<GateCardDeckCreateWithoutDeckInput, GateCardDeckUncheckedCreateWithoutDeckInput>
  }

  export type GateCardDeckCreateManyDeckInputEnvelope = {
    data: GateCardDeckCreateManyDeckInput | GateCardDeckCreateManyDeckInput[]
    skipDuplicates?: boolean
  }

  export type RoomCreateWithoutDecksInput = {
    id?: string
    finished?: boolean
    players?: UserCreateNestedManyWithoutRoomsInput
    winner?: UserCreateNestedOneWithoutVictoriesInput
  }

  export type RoomUncheckedCreateWithoutDecksInput = {
    id?: string
    finished?: boolean
    winnerId?: string | null
    players?: UserUncheckedCreateNestedManyWithoutRoomsInput
  }

  export type RoomCreateOrConnectWithoutDecksInput = {
    where: RoomWhereUniqueInput
    create: XOR<RoomCreateWithoutDecksInput, RoomUncheckedCreateWithoutDecksInput>
  }

  export type UserUpsertWithoutDeckInput = {
    update: XOR<UserUpdateWithoutDeckInput, UserUncheckedUpdateWithoutDeckInput>
    create: XOR<UserCreateWithoutDeckInput, UserUncheckedCreateWithoutDeckInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutDeckInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutDeckInput, UserUncheckedUpdateWithoutDeckInput>
  }

  export type UserUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    accounts?: AccountUpdateManyWithoutUserNestedInput
    Rooms?: RoomUpdateManyWithoutPlayersNestedInput
    victories?: RoomUpdateManyWithoutWinnerNestedInput
  }

  export type UserUncheckedUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    Rooms?: RoomUncheckedUpdateManyWithoutPlayersNestedInput
    victories?: RoomUncheckedUpdateManyWithoutWinnerNestedInput
  }

  export type BakuganUpsertWithWhereUniqueWithoutDeckInput = {
    where: BakuganWhereUniqueInput
    update: XOR<BakuganUpdateWithoutDeckInput, BakuganUncheckedUpdateWithoutDeckInput>
    create: XOR<BakuganCreateWithoutDeckInput, BakuganUncheckedCreateWithoutDeckInput>
  }

  export type BakuganUpdateWithWhereUniqueWithoutDeckInput = {
    where: BakuganWhereUniqueInput
    data: XOR<BakuganUpdateWithoutDeckInput, BakuganUncheckedUpdateWithoutDeckInput>
  }

  export type BakuganUpdateManyWithWhereWithoutDeckInput = {
    where: BakuganScalarWhereInput
    data: XOR<BakuganUpdateManyMutationInput, BakuganUncheckedUpdateManyWithoutDeckInput>
  }

  export type AbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput = {
    where: AbilityCardDeckWhereUniqueInput
    update: XOR<AbilityCardDeckUpdateWithoutDeckInput, AbilityCardDeckUncheckedUpdateWithoutDeckInput>
    create: XOR<AbilityCardDeckCreateWithoutDeckInput, AbilityCardDeckUncheckedCreateWithoutDeckInput>
  }

  export type AbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput = {
    where: AbilityCardDeckWhereUniqueInput
    data: XOR<AbilityCardDeckUpdateWithoutDeckInput, AbilityCardDeckUncheckedUpdateWithoutDeckInput>
  }

  export type AbilityCardDeckUpdateManyWithWhereWithoutDeckInput = {
    where: AbilityCardDeckScalarWhereInput
    data: XOR<AbilityCardDeckUpdateManyMutationInput, AbilityCardDeckUncheckedUpdateManyWithoutDeckInput>
  }

  export type ExclusiveAbilityCardDeckUpsertWithWhereUniqueWithoutDeckInput = {
    where: ExclusiveAbilityCardDeckWhereUniqueInput
    update: XOR<ExclusiveAbilityCardDeckUpdateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedUpdateWithoutDeckInput>
    create: XOR<ExclusiveAbilityCardDeckCreateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedCreateWithoutDeckInput>
  }

  export type ExclusiveAbilityCardDeckUpdateWithWhereUniqueWithoutDeckInput = {
    where: ExclusiveAbilityCardDeckWhereUniqueInput
    data: XOR<ExclusiveAbilityCardDeckUpdateWithoutDeckInput, ExclusiveAbilityCardDeckUncheckedUpdateWithoutDeckInput>
  }

  export type ExclusiveAbilityCardDeckUpdateManyWithWhereWithoutDeckInput = {
    where: ExclusiveAbilityCardDeckScalarWhereInput
    data: XOR<ExclusiveAbilityCardDeckUpdateManyMutationInput, ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckInput>
  }

  export type GateCardDeckUpsertWithWhereUniqueWithoutDeckInput = {
    where: GateCardDeckWhereUniqueInput
    update: XOR<GateCardDeckUpdateWithoutDeckInput, GateCardDeckUncheckedUpdateWithoutDeckInput>
    create: XOR<GateCardDeckCreateWithoutDeckInput, GateCardDeckUncheckedCreateWithoutDeckInput>
  }

  export type GateCardDeckUpdateWithWhereUniqueWithoutDeckInput = {
    where: GateCardDeckWhereUniqueInput
    data: XOR<GateCardDeckUpdateWithoutDeckInput, GateCardDeckUncheckedUpdateWithoutDeckInput>
  }

  export type GateCardDeckUpdateManyWithWhereWithoutDeckInput = {
    where: GateCardDeckScalarWhereInput
    data: XOR<GateCardDeckUpdateManyMutationInput, GateCardDeckUncheckedUpdateManyWithoutDeckInput>
  }

  export type RoomUpsertWithWhereUniqueWithoutDecksInput = {
    where: RoomWhereUniqueInput
    update: XOR<RoomUpdateWithoutDecksInput, RoomUncheckedUpdateWithoutDecksInput>
    create: XOR<RoomCreateWithoutDecksInput, RoomUncheckedCreateWithoutDecksInput>
  }

  export type RoomUpdateWithWhereUniqueWithoutDecksInput = {
    where: RoomWhereUniqueInput
    data: XOR<RoomUpdateWithoutDecksInput, RoomUncheckedUpdateWithoutDecksInput>
  }

  export type RoomUpdateManyWithWhereWithoutDecksInput = {
    where: RoomScalarWhereInput
    data: XOR<RoomUpdateManyMutationInput, RoomUncheckedUpdateManyWithoutDecksInput>
  }

  export type AbilityCardCreateWithoutAbilityCardDeckInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    attributs: $Enums.Attribut
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AbilityCardUncheckedCreateWithoutAbilityCardDeckInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    attributs: $Enums.Attribut
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AbilityCardCreateOrConnectWithoutAbilityCardDeckInput = {
    where: AbilityCardWhereUniqueInput
    create: XOR<AbilityCardCreateWithoutAbilityCardDeckInput, AbilityCardUncheckedCreateWithoutAbilityCardDeckInput>
  }

  export type DeckCreateWithoutAbilityCardDeckInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    user: UserCreateNestedOneWithoutDeckInput
    bakugans?: BakuganCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckCreateNestedManyWithoutDeckInput
    Room?: RoomCreateNestedManyWithoutDecksInput
  }

  export type DeckUncheckedCreateWithoutAbilityCardDeckInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    bakugans?: BakuganUncheckedCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckUncheckedCreateNestedManyWithoutDeckInput
    Room?: RoomUncheckedCreateNestedManyWithoutDecksInput
  }

  export type DeckCreateOrConnectWithoutAbilityCardDeckInput = {
    where: DeckWhereUniqueInput
    create: XOR<DeckCreateWithoutAbilityCardDeckInput, DeckUncheckedCreateWithoutAbilityCardDeckInput>
  }

  export type AbilityCardUpsertWithoutAbilityCardDeckInput = {
    update: XOR<AbilityCardUpdateWithoutAbilityCardDeckInput, AbilityCardUncheckedUpdateWithoutAbilityCardDeckInput>
    create: XOR<AbilityCardCreateWithoutAbilityCardDeckInput, AbilityCardUncheckedCreateWithoutAbilityCardDeckInput>
    where?: AbilityCardWhereInput
  }

  export type AbilityCardUpdateToOneWithWhereWithoutAbilityCardDeckInput = {
    where?: AbilityCardWhereInput
    data: XOR<AbilityCardUpdateWithoutAbilityCardDeckInput, AbilityCardUncheckedUpdateWithoutAbilityCardDeckInput>
  }

  export type AbilityCardUpdateWithoutAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    attributs?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbilityCardUncheckedUpdateWithoutAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    attributs?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DeckUpsertWithoutAbilityCardDeckInput = {
    update: XOR<DeckUpdateWithoutAbilityCardDeckInput, DeckUncheckedUpdateWithoutAbilityCardDeckInput>
    create: XOR<DeckCreateWithoutAbilityCardDeckInput, DeckUncheckedCreateWithoutAbilityCardDeckInput>
    where?: DeckWhereInput
  }

  export type DeckUpdateToOneWithWhereWithoutAbilityCardDeckInput = {
    where?: DeckWhereInput
    data: XOR<DeckUpdateWithoutAbilityCardDeckInput, DeckUncheckedUpdateWithoutAbilityCardDeckInput>
  }

  export type DeckUpdateWithoutAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutDeckNestedInput
    bakugans?: BakuganUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUpdateManyWithoutDeckNestedInput
    Room?: RoomUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateWithoutAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    bakugans?: BakuganUncheckedUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    Room?: RoomUncheckedUpdateManyWithoutDecksNestedInput
  }

  export type ExclusivesAbilityCardsCreateWithoutExclusiveAbilityCardDeckInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bakugan?: BakuganCreateNestedManyWithoutExclusivesAbilityCardsInput
  }

  export type ExclusivesAbilityCardsUncheckedCreateWithoutExclusiveAbilityCardDeckInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bakugan?: BakuganUncheckedCreateNestedManyWithoutExclusivesAbilityCardsInput
  }

  export type ExclusivesAbilityCardsCreateOrConnectWithoutExclusiveAbilityCardDeckInput = {
    where: ExclusivesAbilityCardsWhereUniqueInput
    create: XOR<ExclusivesAbilityCardsCreateWithoutExclusiveAbilityCardDeckInput, ExclusivesAbilityCardsUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
  }

  export type DeckCreateWithoutExclusiveAbilityCardDeckInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    user: UserCreateNestedOneWithoutDeckInput
    bakugans?: BakuganCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckCreateNestedManyWithoutDeckInput
    Room?: RoomCreateNestedManyWithoutDecksInput
  }

  export type DeckUncheckedCreateWithoutExclusiveAbilityCardDeckInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    bakugans?: BakuganUncheckedCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckUncheckedCreateNestedManyWithoutDeckInput
    Room?: RoomUncheckedCreateNestedManyWithoutDecksInput
  }

  export type DeckCreateOrConnectWithoutExclusiveAbilityCardDeckInput = {
    where: DeckWhereUniqueInput
    create: XOR<DeckCreateWithoutExclusiveAbilityCardDeckInput, DeckUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
  }

  export type ExclusivesAbilityCardsUpsertWithoutExclusiveAbilityCardDeckInput = {
    update: XOR<ExclusivesAbilityCardsUpdateWithoutExclusiveAbilityCardDeckInput, ExclusivesAbilityCardsUncheckedUpdateWithoutExclusiveAbilityCardDeckInput>
    create: XOR<ExclusivesAbilityCardsCreateWithoutExclusiveAbilityCardDeckInput, ExclusivesAbilityCardsUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
    where?: ExclusivesAbilityCardsWhereInput
  }

  export type ExclusivesAbilityCardsUpdateToOneWithWhereWithoutExclusiveAbilityCardDeckInput = {
    where?: ExclusivesAbilityCardsWhereInput
    data: XOR<ExclusivesAbilityCardsUpdateWithoutExclusiveAbilityCardDeckInput, ExclusivesAbilityCardsUncheckedUpdateWithoutExclusiveAbilityCardDeckInput>
  }

  export type ExclusivesAbilityCardsUpdateWithoutExclusiveAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bakugan?: BakuganUpdateManyWithoutExclusivesAbilityCardsNestedInput
  }

  export type ExclusivesAbilityCardsUncheckedUpdateWithoutExclusiveAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bakugan?: BakuganUncheckedUpdateManyWithoutExclusivesAbilityCardsNestedInput
  }

  export type DeckUpsertWithoutExclusiveAbilityCardDeckInput = {
    update: XOR<DeckUpdateWithoutExclusiveAbilityCardDeckInput, DeckUncheckedUpdateWithoutExclusiveAbilityCardDeckInput>
    create: XOR<DeckCreateWithoutExclusiveAbilityCardDeckInput, DeckUncheckedCreateWithoutExclusiveAbilityCardDeckInput>
    where?: DeckWhereInput
  }

  export type DeckUpdateToOneWithWhereWithoutExclusiveAbilityCardDeckInput = {
    where?: DeckWhereInput
    data: XOR<DeckUpdateWithoutExclusiveAbilityCardDeckInput, DeckUncheckedUpdateWithoutExclusiveAbilityCardDeckInput>
  }

  export type DeckUpdateWithoutExclusiveAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutDeckNestedInput
    bakugans?: BakuganUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUpdateManyWithoutDeckNestedInput
    Room?: RoomUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateWithoutExclusiveAbilityCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    bakugans?: BakuganUncheckedUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    Room?: RoomUncheckedUpdateManyWithoutDecksNestedInput
  }

  export type GateCardsCreateWithoutGateCardDeckInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    deckId?: string | null
  }

  export type GateCardsUncheckedCreateWithoutGateCardDeckInput = {
    id?: string
    nom: string
    description: string
    maxPerDeck?: number
    key: string
    deckId?: string | null
  }

  export type GateCardsCreateOrConnectWithoutGateCardDeckInput = {
    where: GateCardsWhereUniqueInput
    create: XOR<GateCardsCreateWithoutGateCardDeckInput, GateCardsUncheckedCreateWithoutGateCardDeckInput>
  }

  export type DeckCreateWithoutGateCardDeckInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    user: UserCreateNestedOneWithoutDeckInput
    bakugans?: BakuganCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutDeckInput
    Room?: RoomCreateNestedManyWithoutDecksInput
  }

  export type DeckUncheckedCreateWithoutGateCardDeckInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    bakugans?: BakuganUncheckedCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    Room?: RoomUncheckedCreateNestedManyWithoutDecksInput
  }

  export type DeckCreateOrConnectWithoutGateCardDeckInput = {
    where: DeckWhereUniqueInput
    create: XOR<DeckCreateWithoutGateCardDeckInput, DeckUncheckedCreateWithoutGateCardDeckInput>
  }

  export type GateCardsUpsertWithoutGateCardDeckInput = {
    update: XOR<GateCardsUpdateWithoutGateCardDeckInput, GateCardsUncheckedUpdateWithoutGateCardDeckInput>
    create: XOR<GateCardsCreateWithoutGateCardDeckInput, GateCardsUncheckedCreateWithoutGateCardDeckInput>
    where?: GateCardsWhereInput
  }

  export type GateCardsUpdateToOneWithWhereWithoutGateCardDeckInput = {
    where?: GateCardsWhereInput
    data: XOR<GateCardsUpdateWithoutGateCardDeckInput, GateCardsUncheckedUpdateWithoutGateCardDeckInput>
  }

  export type GateCardsUpdateWithoutGateCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type GateCardsUncheckedUpdateWithoutGateCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DeckUpsertWithoutGateCardDeckInput = {
    update: XOR<DeckUpdateWithoutGateCardDeckInput, DeckUncheckedUpdateWithoutGateCardDeckInput>
    create: XOR<DeckCreateWithoutGateCardDeckInput, DeckUncheckedCreateWithoutGateCardDeckInput>
    where?: DeckWhereInput
  }

  export type DeckUpdateToOneWithWhereWithoutGateCardDeckInput = {
    where?: DeckWhereInput
    data: XOR<DeckUpdateWithoutGateCardDeckInput, DeckUncheckedUpdateWithoutGateCardDeckInput>
  }

  export type DeckUpdateWithoutGateCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutDeckNestedInput
    bakugans?: BakuganUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutDeckNestedInput
    Room?: RoomUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateWithoutGateCardDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    bakugans?: BakuganUncheckedUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    Room?: RoomUncheckedUpdateManyWithoutDecksNestedInput
  }

  export type UserCreateWithoutRoomsInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    accounts?: AccountCreateNestedManyWithoutUserInput
    Deck?: DeckCreateNestedManyWithoutUserInput
    victories?: RoomCreateNestedManyWithoutWinnerInput
  }

  export type UserUncheckedCreateWithoutRoomsInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    Deck?: DeckUncheckedCreateNestedManyWithoutUserInput
    victories?: RoomUncheckedCreateNestedManyWithoutWinnerInput
  }

  export type UserCreateOrConnectWithoutRoomsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRoomsInput, UserUncheckedCreateWithoutRoomsInput>
  }

  export type DeckCreateWithoutRoomInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    user: UserCreateNestedOneWithoutDeckInput
    bakugans?: BakuganCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckCreateNestedManyWithoutDeckInput
  }

  export type DeckUncheckedCreateWithoutRoomInput = {
    id?: string
    name: string
    userId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
    bakugans?: BakuganUncheckedCreateNestedManyWithoutDeckInput
    AbilityCardDeck?: AbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedCreateNestedManyWithoutDeckInput
    GateCardDeck?: GateCardDeckUncheckedCreateNestedManyWithoutDeckInput
  }

  export type DeckCreateOrConnectWithoutRoomInput = {
    where: DeckWhereUniqueInput
    create: XOR<DeckCreateWithoutRoomInput, DeckUncheckedCreateWithoutRoomInput>
  }

  export type UserCreateWithoutVictoriesInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    accounts?: AccountCreateNestedManyWithoutUserInput
    Deck?: DeckCreateNestedManyWithoutUserInput
    Rooms?: RoomCreateNestedManyWithoutPlayersInput
  }

  export type UserUncheckedCreateWithoutVictoriesInput = {
    id: string
    name: string
    email: string
    emailVerified: boolean
    image?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    role?: $Enums.Roles
    username?: string | null
    displayUsername?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    Deck?: DeckUncheckedCreateNestedManyWithoutUserInput
    Rooms?: RoomUncheckedCreateNestedManyWithoutPlayersInput
  }

  export type UserCreateOrConnectWithoutVictoriesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutVictoriesInput, UserUncheckedCreateWithoutVictoriesInput>
  }

  export type UserUpsertWithWhereUniqueWithoutRoomsInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutRoomsInput, UserUncheckedUpdateWithoutRoomsInput>
    create: XOR<UserCreateWithoutRoomsInput, UserUncheckedCreateWithoutRoomsInput>
  }

  export type UserUpdateWithWhereUniqueWithoutRoomsInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutRoomsInput, UserUncheckedUpdateWithoutRoomsInput>
  }

  export type UserUpdateManyWithWhereWithoutRoomsInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutRoomsInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    emailVerified?: BoolFilter<"User"> | boolean
    image?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    role?: EnumRolesFilter<"User"> | $Enums.Roles
    username?: StringNullableFilter<"User"> | string | null
    displayUsername?: StringNullableFilter<"User"> | string | null
  }

  export type DeckUpsertWithWhereUniqueWithoutRoomInput = {
    where: DeckWhereUniqueInput
    update: XOR<DeckUpdateWithoutRoomInput, DeckUncheckedUpdateWithoutRoomInput>
    create: XOR<DeckCreateWithoutRoomInput, DeckUncheckedCreateWithoutRoomInput>
  }

  export type DeckUpdateWithWhereUniqueWithoutRoomInput = {
    where: DeckWhereUniqueInput
    data: XOR<DeckUpdateWithoutRoomInput, DeckUncheckedUpdateWithoutRoomInput>
  }

  export type DeckUpdateManyWithWhereWithoutRoomInput = {
    where: DeckScalarWhereInput
    data: XOR<DeckUpdateManyMutationInput, DeckUncheckedUpdateManyWithoutRoomInput>
  }

  export type UserUpsertWithoutVictoriesInput = {
    update: XOR<UserUpdateWithoutVictoriesInput, UserUncheckedUpdateWithoutVictoriesInput>
    create: XOR<UserCreateWithoutVictoriesInput, UserUncheckedCreateWithoutVictoriesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutVictoriesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutVictoriesInput, UserUncheckedUpdateWithoutVictoriesInput>
  }

  export type UserUpdateWithoutVictoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    accounts?: AccountUpdateManyWithoutUserNestedInput
    Deck?: DeckUpdateManyWithoutUserNestedInput
    Rooms?: RoomUpdateManyWithoutPlayersNestedInput
  }

  export type UserUncheckedUpdateWithoutVictoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    Deck?: DeckUncheckedUpdateManyWithoutUserNestedInput
    Rooms?: RoomUncheckedUpdateManyWithoutPlayersNestedInput
  }

  export type SessionCreateManyUserInput = {
    id: string
    expiresAt: Date | string
    token: string
    createdAt: Date | string
    updatedAt: Date | string
    ipAddress?: string | null
    userAgent?: string | null
  }

  export type AccountCreateManyUserInput = {
    id: string
    accountId: string
    providerId: string
    accessToken?: string | null
    refreshToken?: string | null
    idToken?: string | null
    accessTokenExpiresAt?: Date | string | null
    refreshTokenExpiresAt?: Date | string | null
    scope?: string | null
    password?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type DeckCreateManyUserInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    roomId?: string | null
  }

  export type RoomCreateManyWinnerInput = {
    id?: string
    finished?: boolean
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    providerId?: StringFieldUpdateOperationsInput | string
    accessToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    idToken?: NullableStringFieldUpdateOperationsInput | string | null
    accessTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refreshTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    providerId?: StringFieldUpdateOperationsInput | string
    accessToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    idToken?: NullableStringFieldUpdateOperationsInput | string | null
    accessTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refreshTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountId?: StringFieldUpdateOperationsInput | string
    providerId?: StringFieldUpdateOperationsInput | string
    accessToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    idToken?: NullableStringFieldUpdateOperationsInput | string | null
    accessTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    refreshTokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DeckUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    bakugans?: BakuganUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUpdateManyWithoutDeckNestedInput
    Room?: RoomUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    bakugans?: BakuganUncheckedUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    Room?: RoomUncheckedUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RoomUpdateWithoutPlayersInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    decks?: DeckUpdateManyWithoutRoomNestedInput
    winner?: UserUpdateOneWithoutVictoriesNestedInput
  }

  export type RoomUncheckedUpdateWithoutPlayersInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    winnerId?: NullableStringFieldUpdateOperationsInput | string | null
    decks?: DeckUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type RoomUncheckedUpdateManyWithoutPlayersInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    winnerId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RoomUpdateWithoutWinnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    players?: UserUpdateManyWithoutRoomsNestedInput
    decks?: DeckUpdateManyWithoutRoomNestedInput
  }

  export type RoomUncheckedUpdateWithoutWinnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    players?: UserUncheckedUpdateManyWithoutRoomsNestedInput
    decks?: DeckUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type RoomUncheckedUpdateManyWithoutWinnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ExclusivesAbilityCardsUpdateWithoutBakuganInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutExclusiveAbilityCardsNestedInput
  }

  export type ExclusivesAbilityCardsUncheckedUpdateWithoutBakuganInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutExclusiveAbilityCardsNestedInput
  }

  export type ExclusivesAbilityCardsUncheckedUpdateManyWithoutBakuganInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    maxPerDeck?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DeckUpdateWithoutBakugansInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUpdateManyWithoutDeckNestedInput
    Room?: RoomUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateWithoutBakugansInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    AbilityCardDeck?: AbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    Room?: RoomUncheckedUpdateManyWithoutDecksNestedInput
  }

  export type DeckUncheckedUpdateManyWithoutBakugansInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AbilityCardDeckCreateManyAbilityCardInput = {
    id?: string
    deckId: string
  }

  export type AbilityCardDeckUpdateWithoutAbilityCardInput = {
    id?: StringFieldUpdateOperationsInput | string
    deck?: DeckUpdateOneRequiredWithoutAbilityCardDeckNestedInput
  }

  export type AbilityCardDeckUncheckedUpdateWithoutAbilityCardInput = {
    id?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type AbilityCardDeckUncheckedUpdateManyWithoutAbilityCardInput = {
    id?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type ExclusiveAbilityCardDeckCreateManyExclusiveAbilityCardsInput = {
    id?: string
    deckId: string
  }

  export type BakuganUpdateWithoutExclusivesAbilityCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    Deck?: DeckUpdateManyWithoutBakugansNestedInput
  }

  export type BakuganUncheckedUpdateWithoutExclusivesAbilityCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    Deck?: DeckUncheckedUpdateManyWithoutBakugansNestedInput
  }

  export type BakuganUncheckedUpdateManyWithoutExclusivesAbilityCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExclusiveAbilityCardDeckUpdateWithoutExclusiveAbilityCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    deck?: DeckUpdateOneRequiredWithoutExclusiveAbilityCardDeckNestedInput
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateWithoutExclusiveAbilityCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutExclusiveAbilityCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type GateCardDeckCreateManyGateCardsInput = {
    id?: string
    deckId: string
  }

  export type GateCardDeckUpdateWithoutGateCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    deck?: DeckUpdateOneRequiredWithoutGateCardDeckNestedInput
  }

  export type GateCardDeckUncheckedUpdateWithoutGateCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type GateCardDeckUncheckedUpdateManyWithoutGateCardsInput = {
    id?: StringFieldUpdateOperationsInput | string
    deckId?: StringFieldUpdateOperationsInput | string
  }

  export type AbilityCardDeckCreateManyDeckInput = {
    id?: string
    abilityCardId: string
  }

  export type ExclusiveAbilityCardDeckCreateManyDeckInput = {
    id?: string
    exclusiveAbilityCardsId: string
  }

  export type GateCardDeckCreateManyDeckInput = {
    id?: string
    gateCardsId: string
  }

  export type BakuganUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsUpdateManyWithoutBakuganNestedInput
  }

  export type BakuganUncheckedUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
    ExclusivesAbilityCards?: ExclusivesAbilityCardsUncheckedUpdateManyWithoutBakuganNestedInput
  }

  export type BakuganUncheckedUpdateManyWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    attribut?: EnumAttributFieldUpdateOperationsInput | $Enums.Attribut
    niveauDePuissance?: IntFieldUpdateOperationsInput | number
    image?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deckId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AbilityCardDeckUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    abilityCard?: AbilityCardUpdateOneRequiredWithoutAbilityCardDeckNestedInput
  }

  export type AbilityCardDeckUncheckedUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    abilityCardId?: StringFieldUpdateOperationsInput | string
  }

  export type AbilityCardDeckUncheckedUpdateManyWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    abilityCardId?: StringFieldUpdateOperationsInput | string
  }

  export type ExclusiveAbilityCardDeckUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    exclusiveAbilityCards?: ExclusivesAbilityCardsUpdateOneRequiredWithoutExclusiveAbilityCardDeckNestedInput
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    exclusiveAbilityCardsId?: StringFieldUpdateOperationsInput | string
  }

  export type ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    exclusiveAbilityCardsId?: StringFieldUpdateOperationsInput | string
  }

  export type GateCardDeckUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    gateCards?: GateCardsUpdateOneRequiredWithoutGateCardDeckNestedInput
  }

  export type GateCardDeckUncheckedUpdateWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    gateCardsId?: StringFieldUpdateOperationsInput | string
  }

  export type GateCardDeckUncheckedUpdateManyWithoutDeckInput = {
    id?: StringFieldUpdateOperationsInput | string
    gateCardsId?: StringFieldUpdateOperationsInput | string
  }

  export type RoomUpdateWithoutDecksInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    players?: UserUpdateManyWithoutRoomsNestedInput
    winner?: UserUpdateOneWithoutVictoriesNestedInput
  }

  export type RoomUncheckedUpdateWithoutDecksInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    winnerId?: NullableStringFieldUpdateOperationsInput | string | null
    players?: UserUncheckedUpdateManyWithoutRoomsNestedInput
  }

  export type RoomUncheckedUpdateManyWithoutDecksInput = {
    id?: StringFieldUpdateOperationsInput | string
    finished?: BoolFieldUpdateOperationsInput | boolean
    winnerId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserUpdateWithoutRoomsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    accounts?: AccountUpdateManyWithoutUserNestedInput
    Deck?: DeckUpdateManyWithoutUserNestedInput
    victories?: RoomUpdateManyWithoutWinnerNestedInput
  }

  export type UserUncheckedUpdateWithoutRoomsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    Deck?: DeckUncheckedUpdateManyWithoutUserNestedInput
    victories?: RoomUncheckedUpdateManyWithoutWinnerNestedInput
  }

  export type UserUncheckedUpdateManyWithoutRoomsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    image?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumRolesFieldUpdateOperationsInput | $Enums.Roles
    username?: NullableStringFieldUpdateOperationsInput | string | null
    displayUsername?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DeckUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutDeckNestedInput
    bakugans?: BakuganUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUpdateManyWithoutDeckNestedInput
  }

  export type DeckUncheckedUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
    bakugans?: BakuganUncheckedUpdateManyWithoutDeckNestedInput
    AbilityCardDeck?: AbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    ExclusiveAbilityCardDeck?: ExclusiveAbilityCardDeckUncheckedUpdateManyWithoutDeckNestedInput
    GateCardDeck?: GateCardDeckUncheckedUpdateManyWithoutDeckNestedInput
  }

  export type DeckUncheckedUpdateManyWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roomId?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}