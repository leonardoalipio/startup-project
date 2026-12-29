using System.Reflection;
using Microsoft.OpenApi;
using Swashbuckle.AspNetCore.SwaggerGen;

namespace Web.Api.Infrastructure;

/// <summary>
/// Marks every property that cannot be null as required, so generated TypeScript types match the
/// C# contracts (a non-nullable <c>Guid</c> or <c>string</c> is always present). A nullable reference
/// to another schema cannot carry <c>nullable</c> in OpenAPI 3.0, so it is left optional instead.
/// </summary>
internal sealed class RequiredPropertiesSchemaFilter : ISchemaFilter
{
    public void Apply(IOpenApiSchema schema, SchemaFilterContext context)
    {
        if (schema is not OpenApiSchema { Properties.Count: > 0 } objectSchema)
        {
            return;
        }

        objectSchema.Required ??= new HashSet<string>();
        foreach ((string name, IOpenApiSchema property) in objectSchema.Properties)
        {
            bool nullable = property is OpenApiSchema { Type: JsonSchemaType type } && type.HasFlag(JsonSchemaType.Null);
            if (!nullable && !IsNullableMember(context.Type, name))
            {
                objectSchema.Required.Add(name);
            }
        }
    }

    private static bool IsNullableMember(Type type, string jsonName)
    {
        PropertyInfo? member = type.GetProperty(
            jsonName,
            BindingFlags.Public | BindingFlags.Instance | BindingFlags.IgnoreCase);
        return member is not null && new NullabilityInfoContext().Create(member).ReadState == NullabilityState.Nullable;
    }
}
